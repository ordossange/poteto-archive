import Ember from 'ember';
import request from 'ember-ajax/request';

const { assert, isPresent } = Ember;

export default class GiphyClient {
  constructor(apiKey) {
    assert('You must pass an API key to the Giphy Client', isPresent(apiKey));
  	this.API_KEY = apiKey;
  }

	query(q) {
    let url = `https://api.giphy.com/v1/gifs/search?q=${q}&api_key=${this.API_KEY}&limit=10`;
  	return request(url);
  }
}