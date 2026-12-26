import { test } from 'qunit';
import moduleForAcceptance from '../../tests/helpers/module-for-acceptance';

moduleForAcceptance('Component Mocking', {
  beforeEach() {
    this.application.deferReadiness();
    this.application.register(
      'component:my-component',
      Ember.Component.extend({layout: null})
    );
  }
});

test('can mock components', function(assert) {
  visit('/');
  andThen(function() {
    assert.equal(find('.result').text().trim(), '');
  });
});
