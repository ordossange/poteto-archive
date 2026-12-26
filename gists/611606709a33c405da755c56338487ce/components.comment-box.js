import Ember from 'ember';

const {
  String: { capitalize },
  $,
  Component,
  get,
  set
} = Ember;

export default Component.extend({
  tagName: '',

  storeLastPosition(lastPos) {
    return set(this, 'lastPosition', lastPos);
  },

  setAtomComponent(editor, atomName) {
    return set(this, 'atomToDisplay', atomName);
  },

  didReceiveAttrs() {
    this._super(...arguments);
    let editor = get(this, 'editor.editor');
    let component = this;
    let atKeyCommand = {
      str: 'SHIFT+2',
      run(editor) {
        component.storeLastPosition(editor.range.focusedPosition);
        component.setAtomComponent(editor, 'mention-dropdown');
      }
    };
    editor.registerKeyCommand(atKeyCommand);
  },
  
  closeAtomMenu() {
    $('.mobiledoc-editor__editor').focus();
    set(this, 'atomToDisplay', undefined);
  },
  
	refocusEditor() {
  	get(this, 'editor.editor').run(postEditor => {
      postEditor.insertText(get(this, 'lastPosition'), '');
    });
  },
  
  handleMention(payload) {
    let { fullName } = payload;
    this.closeAtomMenu();
    this.refocusEditor();
    get(this, 'editor').addAtom('mention-atom', fullName, payload);
  },
  
  actions: {
    atomAction(atomName, ...args) {
      let handler = this[`handle${capitalize(atomName)}`].bind(this);
      return handler(...args);
    }
  }
});
