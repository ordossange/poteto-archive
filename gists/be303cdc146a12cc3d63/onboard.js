import PageObject from 'livin/tests/helpers/page-object';

export default class OnboardPage extends PageObject {
  constructor() {
    super(...arguments);
  }
  
  authenticateAndVisitOnboard() {
    return this.setAuthenticatedSession()
      .assertVisitUrl('/onboard');
  }
  
  firstName(name) {
    return this.fillInByName('first_name', name);
  }
  
  lastName(name) {
    return this.fillInByName('last_name', name);
  }
  
  legalName(name) {
    return this.fillInByName('legal_name', name);
  }
  
  phoneNumber(number) {
    return this.fillInByName('phone_number', number);
  }
  
  updateUser() {
    return this.clickSubmitButton()
      .assertCurrentUrl('/banks/login');
  }
}