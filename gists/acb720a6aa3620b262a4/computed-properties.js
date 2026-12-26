var computed;

App.computed = {};

computed = Ember.computed;

App.computed.sample = function(dependentKey) {
  return (computed("" + dependentKey + ".@each", function() {
    var items, length;
    items = this.getWithDefault(dependentKey, Em.A([]));
    length = items.get('length');
    return items[Math.floor(Math.random() * length)] || '';
  })).volatile();
};
