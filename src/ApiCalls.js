/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

const axios = require('axios');
var config = require('config');

const getUserList = (data, infadatoken, cb) => {
  const headers = { headers: { infadatoken } };
  axios.post(config.adApiUsers + 'inf365/admin/users', data, headers).then((res) => cb(res.data)).catch((err) => cb({}));
}

module.exports = { getUserList };
