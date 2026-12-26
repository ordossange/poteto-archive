/* global jest */

var InfoBox = jest.genMockFunction().mockReturnThis();

InfoBox.prototype                       = jest.genMockFunction();
InfoBox.prototype.createInfoBoxDiv_     = jest.genMockFunction();
InfoBox.prototype.getCloseBoxImg_       = jest.genMockFunction().mockReturnThis();
InfoBox.prototype.addClickHandler_      = jest.genMockFunction();
InfoBox.prototype.getCloseClickHandler_ = jest.genMockFunction().mockReturnThis();
InfoBox.prototype.panBox_               = jest.genMockFunction();
InfoBox.prototype.setBoxStyle_          = jest.genMockFunction();
InfoBox.prototype.getBoxWidths_         = jest.genMockFunction();
InfoBox.prototype.onRemove              = jest.genMockFunction();
InfoBox.prototype.draw                  = jest.genMockFunction();
InfoBox.prototype.setOptions            = jest.genMockFunction();
InfoBox.prototype.setContent            = jest.genMockFunction();
InfoBox.prototype.setPosition           = jest.genMockFunction();
InfoBox.prototype.setZIndex             = jest.genMockFunction();
InfoBox.prototype.setVisible            = jest.genMockFunction();
InfoBox.prototype.getContent            = jest.genMockFunction().mockReturnThis();
InfoBox.prototype.getPosition           = jest.genMockFunction().mockReturnThis();
InfoBox.prototype.getZIndex             = jest.genMockFunction().mockReturnThis();
InfoBox.prototype.getVisible            = jest.genMockFunction().mockReturnThis();
InfoBox.prototype.show                  = jest.genMockFunction();
InfoBox.prototype.hide                  = jest.genMockFunction();
InfoBox.prototype.open                  = jest.genMockFunction();
InfoBox.prototype.close                 = jest.genMockFunction();

module.exports = InfoBox;
