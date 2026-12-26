import Ember from 'ember';
import createComponentAtom from 'ember-mobiledoc-editor/utils/create-component-atom';

const { computed, get, set } = Ember;

export default Ember.Controller.extend({
  appName: 'Ember Twiddle',
  
  atoms: computed(function() {
    return [
      createComponentAtom('mention-atom')
    ];
  }),
  
  actions: {
  	updated(mobiledoc) {
      set(this, 'mobiledoc', mobiledoc);
    },
    
    submit() {
      console.log(get(this, 'mobiledoc'));
    }
  }
});
