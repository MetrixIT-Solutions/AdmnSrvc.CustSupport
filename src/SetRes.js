/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

const apiServerStatus = () => {
    return {httpStatus: 200, status: '200', resData: {message: 'IndiFly365 Admin - Customers Support API server is running'}};
  }
  const unKnownErr = () => {
    return {httpStatus: 500, status: '199', resData: {message: '500 - Unknown Error'}};
  }
  const noData = (result) => {
    return {httpStatus: 200, status: '204', resData: {message: '204 - No Data Found', result}};
  }
  const tokenRequired = () => {
    return {httpStatus: 400, status: '192', resData: {message: 'Token is required'}};
  }
  const msdReqFields = () => {
    return {httpStatus: 400, status: '197', resData: {message: 'Provide Mandatory Fields Data'}};
  }
  
  const invalidToken = () => {
    return {httpStatus: 400, status: '191', resData: {message: 'Invalid token'}};
  }
  const tokenExpired = () => {
    return {httpStatus: 400, status: '190', resData: {message: 'Token expired'}};
  }
  const accessDenied = () => {
    return {httpStatus: 400, status: '193', resData: {message: 'Access Denied'}};
  }
  const responseData = (result) => {
    return {httpStatus: 200, status: '200', resData: {message: 'Succes', result}};
  }
  const createFailed = () => {
    return { httpStatus: 400, status: '196', resData: { message: 'Create Failed' } };
  }
  
  module.exports = {
    apiServerStatus, unKnownErr, noData, tokenRequired, msdReqFields,
    invalidToken, tokenExpired, accessDenied, responseData, createFailed
  }
  