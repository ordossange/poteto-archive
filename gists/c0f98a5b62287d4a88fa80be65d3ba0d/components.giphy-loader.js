import Ember from 'ember';
import { task, timeout } from 'ember-concurrency';
import GiphyClient from '../lib/giphy-client';

const { Component, computed, get, set, isBlank } = Ember;
const GIPHY_DEBOUNCE = 1000;

export default Component.extend({
  init() {
  	this._super(...arguments);
    this.results = [];
  },
  
  didReceiveAttrs() {
  	let query = get(this, 'query');
    get(this, 'fetchData').perform(query);
  },
  
  giphyClient: computed(function() {
  	return new GiphyClient('DivqY65FrecXGjVGPHwsVmdBMPOsNsv8');
  }),
  
  fetchData: task(function*(query) {
    if (isBlank(query)) { 
      return; 
    }
    
    yield timeout(GIPHY_DEBOUNCE);
    let giphyClient = get(this, 'giphyClient');
  	let { data } = yield giphyClient.query(query);
    return set(this, 'results', data);
  }).restartable()
});
