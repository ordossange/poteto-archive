App.LoadingMessageComponent = Ember.Component.extend({
  tagName:              'h1',
  classNames:           ['loading', 'animated', 'fadeIn'],
  showLoadingMessages:  false,
  randomLoadingMessage: App.computed.sample('loadingMessages'),
  
  loadingText: Em.computed(function() {
    return 'Loading';
  }),
  
  loadingMessages: [
    'A day without sunshine is like, you know, night.', 
    'My fake plants died because I did not pretend to water them.', 
    'Weather forecast for tonight: dark.'
  ]
});
