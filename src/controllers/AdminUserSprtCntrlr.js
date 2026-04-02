/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

const SetRes = require('../SetRes');
const util = require('../lib/util');
const custSupportSrvc = require('../services/CustSupportSrvc');
const token = require('../tokens');
var cron = require('node-cron');
const custSupport = require('./AdminUserSprtCntrlrVldtns');
const ip = require('ip');

const apiServerStatus = (req, res) => {
  const resObj = SetRes.apiServerStatus();
  util.sendApiResponse(res, resObj);
}

cron.schedule('* * */15 * *', () => {
  custSupportSrvc.getUserSupportCronList();
});

// ---------------------- BEGIN APIs ---------------------- //
const getSupportList = (req, res, next) => {
  const valid = custSupport.supportListValid(req);
  if (valid.flag) {
    const tData = token.adminUserRefreshToken(req.headers.infadatoken, res);
    const tv = custSupport.tokenValidation(tData);
    if (tv.flag) {
      custSupportSrvc.getUserSupportList(req.body, (resobj) => {
        util.sendApiResponse(res, resobj);
      });
    } else {
      util.sendApiResponse(res, tv.result);
    }
  } else {
    util.sendApiResponse(res, valid.result);
  }
}

const getSupportCreate = (req, res, next) => {
  const deviceInfo = JSON.parse(req.headers.infaduiinfo);
  const custSupVald = custSupport.cstSprtCreateValid(req);
  if (custSupVald.flag) {
    const decodedata = token.adminUserRefreshToken(req.headers.infadatoken, res);
    const tv = custSupport.tokenValidation(decodedata);
    if (tv.flag) {
      custSupportSrvc.createUserSupport(req.body, decodedata, deviceInfo, req.headers.infadatoken, (resobj) => {
        util.sendApiResponse(res, resobj);
      });
    } else {
      util.sendApiResponse(res, tv.result);
    }
  } else {
    util.sendApiResponse(res, custSupVald.result);
  }
}

const postTicketSupportCreate = (req, res) => {
  const ipAds = ip.address('public', 'ipv4');
  const TicketCreated = custSupport.TicketedCrt(req);
  if(TicketCreated.flag){
    const decodedata = token.adminUserRefreshToken(req.headers.infadatoken, res);
    const tv = custSupport.tokenValidation(decodedata);
    if(tv.flag){
      custSupportSrvc.CrtSupportTicket(req.body, decodedata.tokenData, ipAds, (resObj) => {
        util.sendApiResponse(res, resObj);
      });
    }else {
      util.sendApiResponse(res, tv.result);
    }
  } else {
    util.sendApiResponse(res, TicketCreated.result);
  }
}

const putSupportStatusUpdate = (req, res, next) => {
  const statusVldtn = custSupport.supportstatusVldtn(req);
  if (statusVldtn.flag) {
    const decodedata = token.adminUserRefreshToken(req.headers.infadatoken, res);
    const tv = custSupport.tokenValidation(decodedata);
    if (tv.flag) {
      custSupportSrvc.custSupportStatus(req.body, decodedata, (resobj) => {
        util.sendApiResponse(res, resobj);
      });
    } else {
      util.sendApiResponse(res, tv.result);
    }
  } else {
    util.sendApiResponse(res, statusVldtn.result);
  }
}

const putSupportDetailsUpdate = (req, res, next) => {
  const statusVldtn = custSupport.supportDetailsVldtn(req);
  if (statusVldtn.flag) {
    const decodedata = token.adminUserRefreshToken(req.headers.infadatoken, res);
    const tv = custSupport.tokenValidation(decodedata);
    if (tv.flag) {
      custSupportSrvc.custSupportDetailsUpdate(req.body, req.params.recordId, decodedata.tokenData, (resObj) => {
        util.sendApiResponse(res, resObj);
      });
    } else {
      util.sendApiResponse(res, tv.result);
    }
  } else {
    util.sendApiResponse(res, statusVldtn.result);
  }
}

const postSupportDetailViewById = (req, res, next) => {
  const valid = custSupport.supportDetailsVldtn(req);
  if (valid.flag) {
    const tData = token.adminUserRefreshToken(req.headers.infadatoken, res);
    const tv = custSupport.tokenValidation(tData);
    if (tv.flag) {
      custSupportSrvc.getUserSupportListById(req.params.recordId, (resObj) => {
        util.sendApiResponse(res, resObj);
      });
    } else {
      util.sendApiResponse(res, tv.result);
    }
  } else {
    util.sendApiResponse(res, valid.result);
  }
}

const postSupportTktsLCList = (req, res, next) => {
  const statusVldtn = custSupport.supportTktLCListldtn(req);
  if (statusVldtn.flag) {
    const decodedata = token.adminUserRefreshToken(req.headers.infadatoken, res);
    const tv = custSupport.tokenValidation(decodedata);
    if (tv.flag) {
      custSupportSrvc.postSupportTktsLCList(req.body, (resobj) => {
        util.sendApiResponse(res, resobj);
      });
    } else {
      util.sendApiResponse(res, tv.result);
    }
  } else {
    util.sendApiResponse(res, statusVldtn.result);
  }
}

// ---------------------- END APIs ---------------------- //

module.exports = {
  apiServerStatus, getSupportList, putSupportStatusUpdate, getSupportCreate, putSupportDetailsUpdate, postSupportDetailViewById,
  postSupportTktsLCList, postTicketSupportCreate
};
