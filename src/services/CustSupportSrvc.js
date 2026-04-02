/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

const async = require('async');

const ApiCalls = require('../ApiCalls')
const SetRes = require('../SetRes');
const logger = require('../lib/logger');
const CustSupportDao = require('../daos/CustSupportDao');
const CustSupportDaoImpl = require('../daosimplements/CustSupportDaoImpl');
const CustSupportClsd = require('../schemas/CustSupportClsd');
const CustsSupport = require('../schemas/CustSupport');
const CustSupportLifecycles = require('../schemas/CustSupportLifecycles');

const getUserSupportList = (reqBody, callback) => {
  const obj = CustSupportDaoImpl.setCustSupportListQuery(reqBody);
  CustSupportDao.getCustSupportList(reqBody.actPgNum, reqBody.rLmt, obj, callback);
}

const getUserSupportCronList = () => {
  const obj = CustSupportDaoImpl.suppTickList();
  CustSupportDao.suppClsdStatusUpdate(obj, (resObj) => {
    if (resObj.status === '200') {
      updateToLostStatus(resObj.resData.result[0].completedIds, 0);
    }
  })
}

const updateToLostStatus = (data, i) => {
  const obj = CustSupportDaoImpl.suppTickListUpdate(data);
  CustSupportDao.suppClsdUpdate(obj, (resObj) => { })
}

const createUserSupport = (reqBody, decodedata, deviceInfo, kmvadatoken, callback) => {
  ApiCalls.getUserList(reqBody, kmvadatoken, (userRes) => {
    if (userRes && userRes.status == '200') {
      const userData = userRes.resData.result.admnUsersList[0]
      const pobj = CustSupportDaoImpl.createUserSupp(reqBody, userData, decodedata.tokenData, deviceInfo);
      const createSupportdata = new CustsSupport(pobj);
      CustSupportDao.createUserSupport(createSupportdata, callback);
      const createLfcSprtdata = new CustSupportLifecycles(pobj);
      CustSupportDao.createUserSupport(createLfcSprtdata, (resObj1) => { })
    }
    else {
      const pobj = CustSupportDaoImpl.createUserSupport(reqBody, decodedata.tokenData, deviceInfo);
      const createSupportdata = new CustsSupport(pobj);
      CustSupportDao.createUserSupport(createSupportdata, callback);
      const createLfcSprtdata = new CustSupportLifecycles(pobj);
      CustSupportDao.createUserSupport(createLfcSprtdata, (resObj2) => { })
    }
  })
}

const custSupportStatus = (reqBody, decodedata, callback) => {
  const obj = CustSupportDaoImpl.custSuportClsdStatus(reqBody, decodedata.tokenData);
  CustSupportDao.StatusUpdateSupport(obj.query, obj.updateObj, (resObj) => {
    if (resObj.status == '200') {
      callback(resObj);
      const pobj = CustSupportDaoImpl.createLifeCycleSupport(resObj.resData, decodedata.tokenData);
      const createSupportdata = new CustSupportLifecycles(pobj);
      CustSupportDao.StatusUpdateLifeCycle(createSupportdata, (resObj1) => { });
      if (resObj.resData.hoda == 'Closed') {
        const supCldData = CustSupportDaoImpl.setsupCldData(resObj.resData, decodedata.tokenData);
        const createSupCldData = new CustSupportClsd(supCldData);
        CustSupportDao.createData(createSupCldData, res => { })
      }
    } else {
      callback(resObj);
    }
  });
}

const custSupportDetailsUpdate = (reqBody, recordId, tokenData, callback) => {
  const obj = CustSupportDaoImpl.custSuportDetatilsStatus(reqBody, recordId, tokenData);
  CustSupportDao.custSupportDetailsUpdate(obj.query, obj.updateObj, callback)
}

const getUserSupportListById = (recordId, callback) => {
  const obj = CustSupportDaoImpl.getUserSupportListById(recordId);
  CustSupportDao.getUserData(obj.query, callback)
}

const postSupportTktsLCList = (reqBody, callback) => {
  const query = CustSupportDaoImpl.supportTktQry(reqBody.sTicket)
  async.parallel([
    (cb) => {
      CustSupportDao.getSupportTktData(query,  (resObj) => {
        cb(null, resObj.resData.result);
      });
    },
    (cb) => {
      CustSupportDao.getSupportTktLcList(query, (resObj1) => {
        cb(null, resObj1.resData.result);
      });
    },
  ], (err, result) => {
    if (err) {
      logger.error('There was an Error in srvc/CustSupportSrvc.js at postSupportTktsLCList:' + err);
    }
    let resData = {supportTicketData: result[0], supportTicketLCList: result[1]}
    const data = SetRes.responseData(resData);
    callback(data);
  });
}

const CrtSupportTicket = (reqBody, tdata, ipAds, callback ) => {
  const data = {...reqBody.resData, ...reqBody.statusData}
  const obj = CustSupportDaoImpl.CrtSupportTicket(data, tdata);
  const createSupportdata = new CustsSupport(obj);
  CustSupportDao.createUserSupport(createSupportdata, callback);
}

module.exports = {
  getUserSupportCronList, getUserSupportList, createUserSupport, custSupportStatus, custSupportDetailsUpdate,
  getUserSupportListById, postSupportTktsLCList, CrtSupportTicket
};
