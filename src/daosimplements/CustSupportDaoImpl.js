/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */
var moment = require('moment');
const CommonSrvc = require('../services/CommonSrvc');
var { v4: uuidv4 } = require('uuid');


const setCustSupportListQuery = (reqBody) => {
  const sStr = reqBody.searchStr || '';
  const query = {
    hoda: reqBody.status,
    delFlag: false,
    '$or': [
      { 'sTicket': { $regex: sStr, $options: "i" } },
      { 'sType': { $regex: sStr, $options: "i" } },
      { 'scName': { $regex: sStr, $options: "i" } },
      { 'scMobCcNum': { $regex: sStr, $options: "i" } },
      { 'scEmID': { $regex: sStr, $options: "i" } },
      { 'hoda': { $regex: sStr, $options: "i" } },
    ],
  };
  const sort = reqBody.sortBy || { cDtNum: -1 };
  return { query, sort };
}

const usersData = (reqBody) => {
  return { delFlag: false, emID: reqBody.custEmail };
}

const suppTickList = () => {
  var past15Days = moment().subtract(15, 'days').format('YYYY-MM-DD');
  var pastDays15Number = moment(past15Days).valueOf();
  var query = [
    {
      $match: {
        'delFlag': false,
        'hoda': 'Completed',
        'uDtNum': { '$gte': pastDays15Number },
      }
    },
    { $group: { '_id': null, 'completedIds': { $addToSet: '$_id' } } },
  ];
  return query;
}

const suppTickListUpdate = (ids) => {
  var currentUTC = CommonSrvc.currUTCObj();
  var query =
  {
    'delFlag': false, '_id': { $in: ids }
  }
  var updateStatusObj = {
    hoda: 'Closed',
    delFlag: false,
    uDtNum: currentUTC.currUTCDtTmNum,
    uDtStr: currentUTC.currUTCDtTmStr
  };
  return { query, updateStatusObj };
}

const supportListCount = () => {
  return [
    { $match: { delFlag: false, hoda: { '$in': ['Open', 'Assigned', 'Inprocess', 'Esculated', 'Hold', 'Completed', 'Closed'] } } },
    { $group: { _id: '$hoda', count: { $sum: 1 } } }
  ];
}

const createUserSupp = (reqBody, userData, tokenData, deviceData) => {
  const currentUTC = CommonSrvc.currUTCObj();
  const number = String(reqBody.custMobNum);
  const data = number.slice(0, 3);
  const dataNum = number.slice(4, 6);
  const hours = currentUTC.currUTCTHorStr;
  const min = currentUTC.currUTCTminStr;
  const sec = currentUTC.currUTCTSecStr;
  var total_seconds = (hours % 3600) + (min * 60) + sec;
  var now = new Date();
  var start = new Date(now.getFullYear(), 0, 0);
  var diff = (now - start) + ((start.getTimezoneOffset() - now.getTimezoneOffset()) * 60 * 1000);
  var oneDay = 1000 * 60 * 60 * 24;
  var day = Math.floor(diff / oneDay);
  return {
    _id: uuidv4(),
    idSeq: {
      seq: currentUTC.currUTCYear + currentUTC.currUTCMonth + currentUTC.currUTCDay,
      desamCode: reqBody.countryCode || '',
      rastrCode: reqBody.stateCode || '',
      jillaCode: reqBody.districtCode || '',
      pincode: reqBody.pincode || '',
      mandal: reqBody.mandal || '',
      vuru: reqBody.vuru || '',
      year: currentUTC.currUTCYear,
      month: currentUTC.currUTCMonth,
      day: currentUTC.currUTCDay
    },

    uType: userData ? 'Account User' : 'Guest User',
    uId: userData._id || '',
    upName: userData.pName || '',
    umName: userData.mName || '',
    uMobCcNum: userData.mobCcNum || '',
    uEmID: userData.emID || '',
    uRefUID: userData.refUID || '',
    uMyPrimary: userData.myPrimary || '',

    at: 'Mobile App',
    dt: deviceData.deviceType,
    dos: deviceData.osName,
    duId: deviceData.deviceUniqueId || '',
    ma: deviceData.macAddress || '',
    ipa: reqBody.ipa,
    ipv: reqBody.ipv,
    bn: deviceData.browserName,
    bv: deviceData.browserVersion,
    ua: deviceData.ua,
    ip: reqBody.ip,

    sTicket: currentUTC.currUTCYear + Number(data) + day + Number(dataNum) + total_seconds,
    sType: reqBody.custSupType,
    scName: reqBody.custName,
    scMobNum: reqBody.custMobNum || '',
    scMobCcNum: reqBody.mobCcNum || '',
    scAltMobCc: reqBody.custAltMobCc || '',
    scAltMobCcNum: reqBody.custAltMobCcNum || '',
    scEmID: reqBody.custEmail || '',
    scAltEmID: reqBody.AtlCustEmail || '',
    sMsg: reqBody.custSupMsg,

    srNotes: reqBody.custSupNotes || '',
    cHoda: 'Active',
    hoda: 'Open',

    cuType: tokenData.ur || tokenData.tt,
    cUser: tokenData.iss,
    cuName: tokenData.pn,
    cDtStr: currentUTC.currUTCDtTmStr,
    cDtNum: currentUTC.currUTCDtTmNum,
    uuType: tokenData.ur || tokenData.tt,
    uUser: tokenData.iss,
    uuName: tokenData.pn,
    uDtStr: currentUTC.currUTCDtTmStr,
    uDtNum: currentUTC.currUTCDtTmNum
  }
}

const createUserSupport = (reqBody, tokenData, deviceData) => {
  const currentUTC = CommonSrvc.currUTCObj();
  const number = String(reqBody.custMobNum);
  const data = number.slice(0, 3);
  const dataNum = number.slice(4, 6);
  const hours = currentUTC.currUTCTHorStr;
  const min = currentUTC.currUTCTminStr;
  const sec = currentUTC.currUTCTSecStr;
  var total_seconds = (hours % 3600) + (min * 60) + sec;
  var now = new Date();
  var start = new Date(now.getFullYear(), 0, 0);
  var diff = (now - start) + ((start.getTimezoneOffset() - now.getTimezoneOffset()) * 60 * 1000);
  var oneDay = 1000 * 60 * 60 * 24;
  var day = Math.floor(diff / oneDay);
  return {
    _id: uuidv4(),
    idSeq: {
      seq: currentUTC.currUTCYear + currentUTC.currUTCMonth + currentUTC.currUTCDay,
      desamCode: reqBody.countryCode || '',
      rastrCode: reqBody.stateCode || '',
      jillaCode: reqBody.districtCode || '',
      pincode: reqBody.pincode || '',
      mandal: reqBody.mandal || '',
      vuru: reqBody.vuru || '',
      year: currentUTC.currUTCYear,
      month: currentUTC.currUTCMonth,
      day: currentUTC.currUTCDay
    },

    uType: 'Guest User',
    uId: tokenData.uid || '',
    upName: reqBody.fullname || '',
    umName: reqBody.middleName || '',
    uMobCcNum: reqBody.mobCuCode || '',
    uEmID: reqBody.usrEmail || '',
    uRefUID: tokenData.uid || '',
    uMyPrimary: tokenData.tt || '',

    at: 'Mobile App',
    dt: deviceData.deviceType,
    dos: deviceData.osName,
    duId: deviceData.deviceUniqueId || '',
    ma: deviceData.macAddress || '',
    ipa: reqBody.ipa,
    ipv: reqBody.ipv,
    bn: deviceData.browserName,
    bv: deviceData.browserVersion,
    ua: deviceData.ua,
    ip: reqBody.ip,

    sTicket: currentUTC.currUTCYear + Number(data) + day + Number(dataNum) + total_seconds,
    sType: reqBody.custSupType,
    scName: reqBody.custName,
    scMobNum: reqBody.custMobNum || '',
    scMobCcNum: reqBody.mobCcNum || '',
    scAltMobCc: reqBody.custAltMobCc || '',
    scAltMobCcNum: reqBody.custAltMobCcNum || '',
    scEmID: reqBody.custEmail || '',
    scAltEmID: reqBody.AtlCustEmail || '',
    sMsg: reqBody.custSupMsg,

    srNotes: reqBody.custSupNotes || '',
    cHoda: 'Active',
    hoda: 'Open',

    cuType: tokenData.ur || tokenData.tt,
    cUser: tokenData.iss,
    cuName: tokenData.pn,
    cDtStr: currentUTC.currUTCDtTmStr,
    cDtNum: currentUTC.currUTCDtTmNum,
    uuType: tokenData.ur || tokenData.tt,
    uUser: tokenData.iss,
    uuName: tokenData.pn,
    uDtStr: currentUTC.currUTCDtTmStr,
    uDtNum: currentUTC.currUTCDtTmNum
  }
}

const custSuportClsdStatus = (reqBody, tokenData) => {
  const currentUTC = CommonSrvc.currUTCObj();
  const query = { delFlag: false, _id: reqBody.recordId };
  const updateObj = {
    srNotes: reqBody.srNotes,
    hoda: reqBody.status,
    uuType: tokenData.ur || tokenData.tt,
    uUser: tokenData.uid,
    uuName: tokenData.pn,
    uDtStr: currentUTC.currUTCDtTmStr,
    uDtNum: currentUTC.currUTCDtTmNum    }

  return { query, updateObj };
}

const custSupClsdData = (resObj) => {
  const data = resObj;
  const currentUTC = CommonSrvc.currUTCObj();
  return {
    _id: uuidv4(),
    idSeq: {
      seq: currentUTC.currUTCYear + currentUTC.currUTCMonth + currentUTC.currUTCDay,
      desamCode: data.desamCode || '',
      rastrCode: data.rastrCode || '',
      jillaCode: data.jillaCode || '',
      pincode: data.pincode || '',
      mandal: data.mandal || '',
      vuru: data.vuru || '',
      year: currentUTC.currUTCYear,
      month: currentUTC.currUTCMonth,
      day: currentUTC.currUTCDay
    },

    uType: data.uType || '',
    uId: data.uId || '',
    upName: data.upName || '',
    umName: data.umName || '',
    uMobCcNum: data.uMobCcNum || '',
    uEmID: data.uEmID || '',
    uRefUID: data.uRefUID || '',
    uMyPrimary: data.uMyPrimary || '',

    at: data.at,
    dt: data.dt,
    dos: data.dos,
    duId: data.duId,
    ipa: data.ipa,
    bn: data.bn,
    bv: data.bv,
    ua: data.ua,

    sType: data.sType,
    sTicket: data.sTicket,
    scName: data.scName,
    scMobNum: data.scMobNum || '',
    scMobCcNum: data.scMobCcNum || '',
    scAltMobCc: data.scAltMobCc || '',
    scAltMobCcNum: data.scAltMobCcNum || '',
    scEmID: data.scEmID || '',
    scAltEmID: data.scAltEmID || '',
    sMsg: data.sMsg,

    srNotes: data.srNotes || '',
    cHoda: data.cHoda,
    hoda: data.hoda,

    cuRakam: data.cuRakam,
    cUser: data.cUser,
    cUserName: data.cUserName,
    cDtStr: data.cDtStr,
    cDtNum: data.cDtNum,
    uuRakam: data.uuRakam,
    uUser: data.uUser,
    uUserName: data.uUserName,
    uDtStr: data.uDtStr,
    uDtNum: data.uDtNum
  };
}

const setsupCldData = (reqBody, tokenData) => {
  const currentUTC = CommonSrvc.currUTCObj();
  return {
    _id: uuidv4(),
    sot: reqBody._id || '',

    idSeq: reqBody.idSeq,

    uType: reqBody.uType,
    uId: reqBody.uId || '',
    upName: reqBody.upName || '',
    umName: reqBody.umName || '',
    uMobCcNum: reqBody.uMobCcNum || '',
    uEmID: reqBody.uEmID || '',
    uRefUID: reqBody.uRefUID || '',
    uMyPrimary: reqBody.uMyPrimary || '',

    sType: reqBody.sType,
    sTicket: reqBody.sTicket,
    scName: reqBody.scName,
    scMobCc: reqBody.scMobCc || '',
    scMobNum: reqBody.scMobNum || '',
    scMobCcNum: reqBody.scMobCcNum,
    scAltMobCc: reqBody.scAltMobCc || '',
    scAltMobNum: reqBody.scAltMobNum || '',
    scAltMobCcNum: reqBody.scAltMobCcNum || '',
    scEmID: reqBody.scEmID || '',
    scAltEmID: reqBody.scAltEmID || '',
    sMsg: reqBody.sMsg,

    cHoda: reqBody.hoda == 'Closed' ? 'Closed' : 'Active',
    hoda: reqBody.hoda,

    cuType: tokenData.ur || tokenData.tt,
    cUser: tokenData.iss,
    cuName: tokenData.pn,
    cDtStr: currentUTC.currUTCDtTmStr,
    cDtNum: currentUTC.currUTCDtTmNum,
    uuType: tokenData.ur || tokenData.tt,
    uUser: tokenData.uid,
    uuName: tokenData.pn,
    uDtStr: currentUTC.currUTCDtTmStr,
    uDtNum: currentUTC.currUTCDtTmNum
  };
}

const createLifeCycleSupport = (resData, tokenData) => {
  const currentUTC = CommonSrvc.currUTCObj();
  return {
    _id: uuidv4(),
    idSeq: {
      seq: resData.idSeq.seq,
      desamCode: resData.idSeq.desamCode || '',
      rastrCode: resData.idSeq.rastrCode || '',
      jillaCode: resData.idSeq.jillaCode || '',
      pincode: resData.idSeq.pincode || '',
      mandal: resData.idSeq.mandal || '',
      vuru: resData.idSeq.vuru || '',
      year: currentUTC.currUTCYear,
      month: currentUTC.currUTCMonth,
      day: currentUTC.currUTCDay
    },

    uType: resData.uType,
    uId: resData.uId,
    fName: resData.fName,
    lName: resData.lName,
    uMobCcNum: resData.uMobCcNum,
    uEmID: resData.uEmID,
    uRefUID: resData.uRefUID,

    aaUser: resData.aaUser,
    aafName: resData.aafName,
    aalName: resData.aalName,
    aauMobCcNum: resData.aauMobCcNum,
    aauEmID: resData.aauEmID,
    aauRefUID: resData.aauRefUID,

    at: resData.at,
    dt: resData.dt,
    dos: resData.dos,
    duId: resData.duId || '',
    ma: resData.ma || '',
    ipa: resData.ipa,
    ipv: resData.ipv,
    bn: resData.bn,
    bv: resData.bv,
    ua: resData.ua,
    ip: resData.ip,

    sTicket: resData.sTicket,
    sType: resData.sType,
    scName: resData.scName,
    scMobNum: resData.scMobNum || '',
    scMobCcNum: resData.scMobCcNum || '',
    scAltMobCc: resData.scAltMobCc || '',
    scAltMobCcNum: resData.scAltMobCcNum || '',
    scEmID: resData.scEmID || '',
    scAltEmID: resData.scAltEmID || '',
    sMsg: resData.sMsg,

    srNotes: resData.srNotes || '',
    cHoda: resData.cHoda,
    hoda: resData.hoda,

    cuType: resData.cuType,
    cUser: resData.cUser,
    cuName: resData.cuName,
    cDtStr: resData.cDtStr,
    cDtNum: resData.cDtNum,
    uuType: resData.uuType,
    uUser: resData.uUser,
    uuName: resData.uuName,
    uDtStr: resData.uDtStr,
    uDtNum: resData.uDtNum
  }
}

const custSuportDetatilsStatus = (reqBody, recordId, tokenData) => {
  var currentUTC = CommonSrvc.currUTCObj();

  var query = { delFlag: false, _id: recordId }

  var updateObj = {
    sType: reqBody.service,
    scName: reqBody.fullName,
    scMobNum: reqBody.mobNumber,
    scEmID: reqBody.userEmail,
    sMsg: reqBody.userMsg,
    srNotes: reqBody.custSupNotes,

    uuType: tokenData.ur || tokenData.tt,
    uUser: tokenData.uid,
    uuName: tokenData.pn,
    uDtStr: currentUTC.currUTCDtTmStr,
    uDtNum: currentUTC.currUTCDtTmNum
  };

  return { query, updateObj };
}

const getUserSupportListById = (_id) => {
  var query = { delFlag: false, _id};
  return  {query};
}

const supportTktQry = (sTicket) => {
  return {delFlag: false, sTicket}
}

const CrtSupportTicket = (data1, tokenData) => {
  const currentUTC = CommonSrvc.currUTCObj();
  const currentDate = new Date();
  var currentYear = currentDate.getFullYear();
  var currentMonth = currentDate.getMonth() + 1;
  var currentDay = currentDate.getDate();

  const number = String(data1.mobNum);
  const data = number.slice(0, 3);
  const dataNum = number.slice(4, 6);
  const hours = currentUTC.currUTCTHorStr;
  const min = currentUTC.currUTCTminStr;
  const sec = currentUTC.currUTCTSecStr;
  var total_seconds = (hours % 3600) + (min * 60) + sec;
  var now = new Date();
  var start = new Date(now.getFullYear(), 0, 0);
  var diff = (now - start) + ((start.getTimezoneOffset() - now.getTimezoneOffset()) * 60 * 1000);
  var oneDay = 1000 * 60 * 60 * 24;
  var day = Math.floor(diff / oneDay);

  return {
    _id: data._id,
    idSeq : {
      seq: currentDate,
      desamCode: '',
      rastrCode: '',
      year: currentYear,
      month: currentMonth,
      day : currentDay
    },

    uType: data1.cuType,
    uId: data1.user,
    fName: data1.fName,
    lName: data1.lName,
    uMobCcNum: data1.mobCc + data1.mobNum,
    uEmID: data1.emID,
    uRefUID: data1.refUID,

    at: data1.at,
    dt: data1.dt,
    dos: data1.dos,
    duId: data1.duId,
    ma: data1.ma,
    ipa: data1.ipa,
    ipv: data1.ipv,
    bn: data1.bn,
    bv: data1.bv,
    ua: data1.ua,
    ip: data1.ip,

    sType: 'Ticket',
    sTicket: currentUTC.currUTCYear + Number(data) + day + Number(dataNum) + total_seconds,
    scName: data1.fName + ' ' + data1.lName,
    scMobCc: data1.mobCc,
    scMobNum: data1.mobNum,
    scMobCcNum: data1.mobCc +  data1.mobNum,
    scAltMobCc: '',
    scAltMobNum: '',
    scAltMobCcNum: '',
    scEmID: data1.emID,
    scAltEmID: '',
    sMsg: data1.csNotes,

    aaUser: '',
    aafName: '',
    aalName: '',
    aauMobCcNum: '',
    aauEmID: '',
    aauRefUID: '',
    srNotes: '',
    cHoda: data1.custStatus,
    hoda: data1.cStatus,

    cuType: tokenData.ur || tokenData.tt,
    cUser: tokenData.iss,
    cuName: tokenData.pn,
    cDtStr: currentUTC.currUTCDtTmStr,
    cDtNum: currentUTC.currUTCDtTmNum,
    uuType: tokenData.ur || tokenData.tt,
    uUser: tokenData.uid,
    uuName: tokenData.pn,
    uDtStr: currentUTC.currUTCDtTmStr,
    uDtNum: currentUTC.currUTCDtTmNum

  }

}

module.exports = {
  setCustSupportListQuery, createUserSupp, usersData, suppTickListUpdate, suppTickList, supportListCount, createUserSupport, custSuportClsdStatus,
  custSupClsdData, setsupCldData, createLifeCycleSupport, custSuportDetatilsStatus, getUserSupportListById, supportTktQry, CrtSupportTicket
};


// _id: '659fcc6eb92cde7846675ftj6',
// user: 'd6bb35b5-9ad5-410a-953f-9e21d9cc1e8b',
// refUID: 'ramana',
// crCode: 'DKJGRDF43',
// name: 'ramana',
// enquiry: 'Reissue',
// mobNum: '5555555555',
// emID: 'ramana@gmail.com',
// pnrNo: 'DHFDXC4VR4',
// notes: 'done5',
// cStatus: 'Ticketed',
// custStatus: 'Active',
// delFlag: false,
// cuType: 'App Owner',
// cUser: 'ADMNUID0001',
// cuName: 'Super Admin',
// cDtStr: '2024-01-10 10:52:56',
// cDtNum: 1704950576000,
// uuType: 'App Owner',
// uUser: 'ADMNUID0001',
// uuName: 'Super Admin',
// uDtStr: '2024-01-17 10:07:32',
// uDtNum: 1705466252000,
// csNotes: 'data  hi ramana'
