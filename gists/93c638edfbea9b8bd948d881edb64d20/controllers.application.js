import Ember from 'ember';
import deeplySet from '../utils/deeply-set';

export default Ember.Controller.extend({
  appName: 'Ember Twiddle',
  hierarchy: {},
  
  init() {
    this._super(...arguments);
    deeplySet(this.get('hierarchy'), 'company.region.department.employee.name', 'Jim Bob');
    deeplySet(this.get('hierarchy'), 'company.region.department.employee.age', 25);
    deeplySet(this.get('hierarchy'), 'company.region.department.name', 'Accounting');
  }                                    
});
