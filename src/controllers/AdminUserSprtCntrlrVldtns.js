/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

const SetRes = require('../SetRes');
const tType = 'VO Admin';

const supportListValid = (req) => {
  const reqBody = req.body;
  if (!req.headers.infadatoken) {
    const tr = SetRes.tokenRequired();
    return { flag: false, result: tr };
  } else if (!reqBody.actPgNum || !reqBody.rLmt || !reqBody.status) {
    const mrf = SetRes.msdReqFields();
    return { flag: false, result: mrf };
  } else {
    return { flag: true };
  }
}

const cstSprtCreateValid = (req) => {
  const reqBody = req.body;
  if (!req.headers.infadatoken) {
    const tokenResult = SetRes.tokenRequired();
    return { flag: false, result: tokenResult };
  } else {
    const data = cutSprtVldData(reqBody);
    if (!data) {
      const msId = SetRes.msdReqFields();
      return { flag: false, result: msId };
    } else {
      return { flag: true };
    }
  }
}

const TicketedCrt = (req) => {
  if(!req.headers.infadatoken) {
    const tokenResult = SetRes.tokenRequired();
    return { flag: false, result: tokenResult };
  }else {
    return { flag: true };
  }
}

const tokenValidation = (tData) => {
  if (!tData) {
    const it = SetRes.invalidToken();
    return { flag: false, result: it };
  } else if (tData.isExpired) {
    const te = SetRes.tokenExpired();
    return { flag: false, result: te };
  }
  //  else if (tData.tokenData && tData.tokenData.tt !== tType) {
  //   const ad = SetRes.accessDenied();
  //   return { flag: false, result: ad };
  // } 
  else {
    return { flag: true };
  }
}

const supportstatusVldtn = (req) => {
  const reqBody = req.body;
  if (!req.headers.infadatoken) {
    const tr = SetRes.tokenRequired();
    return { flag: false, result: tr };
  } else if (!reqBody.recordId || !reqBody.status) {
    const mrf = SetRes.msdReqFields();
    return { flag: false, result: mrf };
  } else {
    return { flag: true };
  }
}

const supportDetailsVldtn = (req) => {
  if (!req.headers.infadatoken) {
    const tr = SetRes.tokenRequired();
    return { flag: false, result: tr };
  } else if (!req.params.recordId) {
    const mrf = SetRes.msdReqFields();
    return { flag: false, result: mrf };
  } else {
    return { flag: true };
  }
}

const supportTktLCListldtn = (req) => {
  const reqBody = req.body;
  if (!req.headers.infadatoken) {
    const tr = SetRes.tokenRequired();
    return { flag: false, result: tr };
  // } else if (!reqBody.recordId) {
  //   const mrf = SetRes.msdReqFields();
    return { flag: false, result: mrf };
  } else {
    return { flag: true };
  }
}

module.exports = {
  tokenValidation, cstSprtCreateValid, supportListValid, supportstatusVldtn, supportDetailsVldtn, supportTktLCListldtn,
  TicketedCrt
};

const cutSprtVldData = (reqBody) => {
  if (reqBody.custName && reqBody.custSupType && reqBody.custSupMsg) {
    return true;
  } else {
    return false;
  }
}