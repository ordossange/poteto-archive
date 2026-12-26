import Ember from 'ember';
import { pipeline, step, CANCEL } from 'ember-pipeline';
import timeout from '../utils/timeout';

export default Ember.Controller.extend({
  result: 'Nothing run yet',
  value: 10,
  
  fizzBuzz: Ember.computed(function() {
    return pipeline(this, [
    	step('validateInput'),
      step('handleThreeCase'),
    	step('handleFiveCase'),
    	step('handleAllOtherCases'),
      step('thinking'),
      step('printResult')
  	]).onCancel((cancellation) => this.handleCancel(cancellation));
  }),
  validateInput(value) {
    let v = parseInt(value);
    return isNaN(v)
      ? CANCEL('Invalid - Numbers plz :p')
    	: this.set('value', v);
  },
  handleThreeCase(value) {
    return value % 3 === 0 
      ? 'Fizz'
    	: '';
  },
  handleFiveCase(acc = '') {
    let b = this.get('value') % 5 === 0 
    	? 'Buzz' 
    	: '';
  	return acc + b;
  },
  handleAllOtherCases(acc = '') {
  	return acc === '' 
      ? CANCEL('Cancelled - Not divisible by 3 or 5') 
    	: acc;
  },
  thinking(result) {
    this.set('result', 'Checking printer ink levels...');
  	return timeout(1000)
      .then(() => result);
  },
  printResult(result) {
  	return this.set('result', result);
  },
  handleCancel(cancellation) {
  	switch (cancellation.fnName) {
      default:
        this.set('result', cancellation.reason);
        break;
    }
  },
  
  actions: {
  	calculate(...args) {
      return this.get('fizzBuzz').perform(...args);
    }
  }
});
