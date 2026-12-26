import Ember from 'ember';
import { module } from 'qunit';
import startApp from 'livin/tests/helpers/start-app';
import OnboardPage from 'livin/tests/helpers/page-objects/onboard';
import { test } from 'qunit';

const { run } = Ember;
let application;

module('Acceptance | onboard', {
  beforeEach() {
    application = startApp();
  },

  afterEach() {
    run(application, 'destroy');
  }
});

test('it updates the user', function(assert) {
  return new OnboardPage(assert, { application })
    .authenticateAndVisitOnboard()
    .firstName('Drew')
    .lastName('Baker')
    .legalName('Drew the Baker')
    .phoneNumber('1234567')
    .updateUser();
});
