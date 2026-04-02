/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

const AdminUserSprtCntrlr = require('../controllers/AdminUserSprtCntrlr');

module.exports.controller = (app) => {

  app.get('/', AdminUserSprtCntrlr.apiServerStatus);

  app.post('/inf365/admin/users/sprt/list', AdminUserSprtCntrlr.getSupportList);
  app.post('/inf365/admin/users/sprt/create', AdminUserSprtCntrlr.getSupportCreate);
  app.put('/inf365/admin/users/sprt/status/Update', AdminUserSprtCntrlr.putSupportStatusUpdate);
  app.put('/inf365/admin/users/sprt/details/Update/:recordId', AdminUserSprtCntrlr.putSupportDetailsUpdate);
  app.post('/inf365/admin/users/sprt/details/view/:recordId', AdminUserSprtCntrlr.postSupportDetailViewById);
  app.post('/inf365/admin/users/sprt/lifecycles/list', AdminUserSprtCntrlr.postSupportTktsLCList);
  app.post('/inf365/admin/users/status/updatesprt/create', AdminUserSprtCntrlr.postTicketSupportCreate);
}
