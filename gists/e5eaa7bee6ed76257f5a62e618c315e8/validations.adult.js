import Ember from 'ember';
import { validateNumber } from 'ember-changeset-validations/validators';
import UserValidations from './user';

const { assign } = Ember;

export default assign({}, UserValidations, {
  age: validateNumber({ gte: 18 })
});