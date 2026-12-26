const MESSAGES = {
  400(foo) { 
    // stuff
  },
  404(foo) {
    // stuff
  },
  500(foo) {
    // stuff
  }
};

function blah(statusCode, foo) {
  return MESSAGES[statusCode](foo) || '¯\\_(ツ)_/¯';
}