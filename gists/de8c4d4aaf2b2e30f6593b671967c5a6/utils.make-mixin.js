import Ember from 'ember';

const { Mixin } = Ember;
const { assign } = Object;

export default function makeMixin(props = {}) {
	return Mixin.create(assign({}, props));
}