enteredViewport: Ember.computed('boundingClientRect', 'windowHeight', 'windowWidth', function() {
  var rect, windowHeight, windowWidth;
  rect =         this.get('boundingClientRect');
  windowHeight = this.get('windowHeight');
  windowWidth =  this.get('windowWidth');
  return (
    rect.top >= 0 && 
    rect.left >= 0 && 
    rect.bottom <= windowHeight && 
    rect.right <= windowWidth
  );
}),

exitedViewport: Ember.computed.not('enteredViewport'),