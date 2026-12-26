import Ember from 'ember';

const setReadOnly = (context, name, value) => {
  const writable = false;
  const configurable = false;
  const enumerable = true;
  Ember.defineProperty(context, name, { value, writable, configurable, enumerable });
};

export default Ember.Controller.extend({
    appName: 'Ember Twiddle',

    init() {
        setReadOnly(this, 'foo', 'bar');
	}
});
