export default class ValidationResult {
	constructor(validation, message) {
  	this.validation = validation;
    this.message = message;
  }
  
  get isValid() {
  	return this.validation === true;
  }
  
  get isInvalid() {
  	return !this.isValid;
  }
}