import Ember from 'ember';

const {
  Mixin,
  $,
  get,
  getWithDefault,
  K,
  run: { scheduleOnce, bind }
} = Ember;

export default Mixin.create({
  onClickOutside: K,

  didInsertElement() {
    this._super(...arguments);
    scheduleOnce('afterRender', this, 'bindOutsideClickListener');
  },

  willDestroyElement() {
    this._super(...arguments);
    this.unbindOutsideClickListener();
  },

  /**
   * In order to work on tagless components, we cannot rely on `this.$()`
   * being available. The consuming Component must implement `onClickOutside`
   * to respond to clicks outside of its element.
   *
   * @param {Event} evt
   * @public
   * @return {Void}
   */
  handleOutsideClick(evt) {
    const $element = $(getWithDefault(this, 'elementSelector', get(this, 'element'))) || this.$();

    if (!$(evt.target).closest($element).length) {
      this.onClickOutside(evt);
    }
  },

  bindOutsideClickListener() {
    $(document).on(`click.${get(this, 'elementId')}`, bind(this, 'handleOutsideClick'));
  },

  unbindOutsideClickListener() {
    $(document).off(`click.${get(this, 'elementId')}`, bind(this, 'handleOutsideClick'));
  }
});