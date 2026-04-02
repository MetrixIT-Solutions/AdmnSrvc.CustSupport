/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

const CustSupportClsd = require('../schemas/CustSupportClsd');
const CustSupportLifecycles = require('../schemas/CustSupportLifecycles');
const CustSupport = require('../schemas/CustSupport');
const logger = require('../lib/logger');
const SetRes = require('../SetRes');

const createUserSupport = (createUserData, callback) => {
  createUserData.save().then((uResObj) => {
    const result = SetRes.responseData(uResObj);
    callback(result);
  }).catch((error) => {
    logger.error('Un-konwn Error in daos/CustsSupportDao.js, at createUserSupport:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  });
};

const suppClsdStatusUpdate = (query, callback) => {
  CustSupport.aggregate(query, (err, result) => {
    if (err) {
      const uMsg = SetRes.unKnownErr([]);
      callback(uMsg);
    } else if (result && result.length > 0) {
      const resMsg = SetRes.responseData(result);
      callback(resMsg);
    } else {
      const noDataMsg = SetRes.noData([]);
      callback(noDataMsg);
    }
  });
}

const getSupportTktData = (query, callback) => {
  CustSupport.findOne(query).then((resObj) => {
    if (resObj && resObj._id) {
      const result = SetRes.responseData(resObj);
      callback(result);
    } else {
      const noData = SetRes.noData({});
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-konwn Error in daos/CustsSupportDao.js, at getSupportTktData:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  })
}

const suppClsdUpdate = (obj, callback) => {
  CustSupport.updateMany(obj.query, { $set: obj.updateStatusObj }, { new: true }, (error, resObj) => {
    if (error) {
      logger.error('Unknown Error in daos/CustSupportDao.js, at supportList(countDocuments):' + error);
      const uMsg = SetRes.unKnownErr([]);
      callback(uMsg);
    } else if (resObj && resObj.nModified >= 1) {
      const resMsg = SetRes.responseData(resObj);
      callback(resMsg);
    } else {
      const noDataMsg = SetRes.noData([]);
      callback(noDataMsg);
    }
  });
}

const getCustSupportList = (actPgNum, rLmt, qObj, callback) => {
  let resultObj = { supportListCount: 0, supportList: [] };
  if (qObj.query.hoda == 'Closed') {
    CustSupportClsd.find(qObj.query).sort(qObj.sort).skip((actPgNum - 1) * rLmt).limit(rLmt).then((resObj) => {
      if (resObj && resObj.length > 0) {
        resultObj = { supportListCount: resObj.length, supportList: resObj };
        CustSupport.countDocuments(qObj.query).then((resultCount) => {
          if (resultCount) {
            resultObj = { supportListCount: resultCount, supportList: resObj };
            const result = SetRes.responseData(resultObj);
            callback(result);
          } else {
            const result = SetRes.responseData(resultObj);
            callback(result);
          }
        }).catch((errorCount) => {
          logger.error('Unknown Error in daos/CustSupportDao.js, at supportList(countDocuments):' + errorCount);
          const result = SetRes.responseData(resultObj);
          callback(result);
        })
      } else {
        const noData = SetRes.noData(resultObj);
        callback(noData);
      }
    }).catch((error) => {
      logger.error('Unknown Error in daos/CustSupportDao.js, at supportList:' + error);
      const uke = SetRes.unKnownErr(resultObj);
      callback(uke);
    })
  } else {
    CustSupport.find(qObj.query).sort(qObj.sort).skip((actPgNum - 1) * rLmt).limit(rLmt).then((resObj) => {
      if (resObj && resObj.length > 0) {
        resultObj = { supportListCount: resObj.length, supportList: resObj };
        CustSupport.countDocuments(qObj.query).then((resultCount) => {
          if (resultCount) {
            resultObj = { supportListCount: resultCount, supportList: resObj };
            const result = SetRes.responseData(resultObj);
            callback(result);
          } else {
            const result = SetRes.responseData(resultObj);
            callback(result);
          }
        }).catch((errorCount) => {
          logger.error('Unknown Error in daos/CustSupportDao.js, at supportList(countDocuments):' + errorCount);
          const result = SetRes.responseData(resultObj);
          callback(result);
        })
      } else {
        const noData = SetRes.noData(resultObj);
        callback(noData);
      }
    }).catch((error) => {
      logger.error('Unknown Error in daos/CustSupportDao.js, at supportList:' + error);
      const uke = SetRes.unKnownErr(resultObj);
      callback(uke);
    })
  }
}

const supportListCount = (obj, callback) => {
  CustSupport.aggregate(obj, (err, result) => {
    if (err) {
      const uMsg = SetRes.unKnownErr([]);
      callback(uMsg);
    } else if (result && result.length > 0) {
      const resMsg = SetRes.responseData(result);
      callback(resMsg);
    } else {
      const noDataMsg = SetRes.noData([]);
      callback(noDataMsg);
    }
  });
}

const StatusUpdateSupport = (query, updateOb, callback) => {
  CustSupport.findOneAndUpdate(query, {$set: updateOb }, { new: true }).then((result) => {
    if (result && result._id) {
      callback({ httpStatus: 200, status: '200', resData: result });
    } else {
      callback({ httpStatus: 400, status: '195', resData: {} });
    }
  }).catch((error) => {
    logger.error('Unknown Error in daos/CustSupportDao.js, at StatusUpdateSupport:' + error);
    callback({ httpStatus: 500, status: '199', resData: {} });
  })
}

const statusUpdateClsd = (query, updateObj, callback) => {
  CustSupportClsd.findOneAndUpdate(query, { $set: updateObj }, { new: true }).then((result) => {
    if (result && result._id) {
      callback({ httpStatus: 200, status: '200', resData: result });
    } else {
      callback({ httpStatus: 400, status: '195', resData: {} });
    }
  }).catch((error) => {
    logger.error('Unknown Error in daos/CustSupportDao.js, at StatusUpdateSupportClsd:' + error);
    callback({ httpStatus: 500, status: '199', resData: {} });
  })
}
const createData = (createData, callback) => {
  createData.save((error, result) => {
    if (error) {
      logger.error('Unknown Error in daos/CustSupportDao.js, at createData:' + error);
      callback({ httpStatus: 500, status: '199', resData: {} });
    } else if (result && result._id) {
      callback({ httpStatus: 200, status: '200', resData: result });
    } else {
      callback({ httpStatus: 400, status: '196', resData: {} });
    }
  });
}

const StatusUpdateLifeCycle = (createLifeCycle, callback) => {
  createLifeCycle.save().then((resObj) => {
    if (resObj && resObj._id) {
      const result = SetRes.responseData(resObj);
      callback(result);
    } else {
      const cf = SetRes.createFailed(resObj);
      callback(cf);
    }
  }).catch((error) => {
    logger.error('Unknown Error in daos/CustSupportDao.js, at StatusUpdateLifeCycle:' + error);
    const uke = SetRes.unKnownErr({});
    callback(uke);
  });
}

const custSupportDetailsUpdate = (query, updateObj, callback) => {
  CustSupport.findOneAndUpdate(query, { $set: updateObj }, { new: true }).then((result) => {
    if (result && result._id) {
      callback({ httpStatus: 200, status: '200', resData: result });
    } else {
      callback({ httpStatus: 400, status: '195', resData: {} });
    }
  }).catch((error) => {
    logger.error('Unknown Error in daos/CustSupportDao.js, at custSupportDetailsUpdate:' + error);
    callback({ httpStatus: 500, status: '199', resData: {} });
  })
}

const getSupportTktLcList = (query, callback) => {
  CustSupportLifecycles.find(query).sort({uDtStr: 1}).then((resObj) => {
    if (resObj && resObj.length > 0) {
      const result = SetRes.responseData(resObj);
      callback(result);
    } else {
      const noData = SetRes.noData({});
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-konwn Error in daos/CustsSupportDao.js, at getSupportTktLcList:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  })
}

module.exports = {
  getCustSupportList, getSupportTktData, suppClsdStatusUpdate, suppClsdUpdate, createUserSupport, supportListCount, StatusUpdateSupport,
  statusUpdateClsd, createData, StatusUpdateLifeCycle, custSupportDetailsUpdate, getSupportTktLcList
};
