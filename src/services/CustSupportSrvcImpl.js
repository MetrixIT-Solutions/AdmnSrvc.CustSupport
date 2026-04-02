/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

const logger = require('../lib/logger');
const CustsSupportDaoImpl = require('../daosimplements/CustSupportDaoImpl');
const CustsSupportClsd = require('../schemas/CustSupportClsd');
const CustsSupportDao = require('../daos/CustSupportDao');

const CustsSupportSrvcClosed = (resObj) => {
  const custSupClsd = CustsSupportDaoImpl.custSupClsdData(resObj);
  const pObj = new CustsSupportClsd(custSupClsd);
  CustsSupportDao.createUserSupport(pObj, (err, resObj2) => {
    if (err) {
      logger.error('Un-known Error in service/CustsSupportSrvcImpl.js at CustsSupportSrvcClosed ' + err);
    }
  });
}

module.exports = {
  CustsSupportSrvcClosed
};
