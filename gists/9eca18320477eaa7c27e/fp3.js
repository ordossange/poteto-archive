// birth-day/component.js
import Ember from 'ember';
import moment from 'moment';

const { 
  Component, 
  computed,
  get
} = Ember;

export default Component.extend({
  birthDate: null,
  today: null,
  isBirthday: false,
  
  didReceiveAttrs() {
    let isBirthday = this.checkBirthday(
      moment(get(this, 'today')), 
      moment(get(this, 'birthDate'))
    );

    set(this, 'isBirthday', isBirthday);
  },

  checkBirthday(today, birthDate)
    return (today.month() === birthDate.month()) && 
      (today.day() === birthDate.day());
  })
});