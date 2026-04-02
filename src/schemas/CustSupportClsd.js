/**
 * Copyright (C) Skillworks IT - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Jan 2023
 */

var config = require('config');
var mongoose = require('mongoose');
var {v4: uuidv4} = require('uuid');

mongoose.createConnection(config.mongoDBConnection, {useUnifiedTopology: true, useNewUrlParser: true});
const Schema = mongoose.Schema; 

// --- Begin: Customers Support Closed Schema --- //
const schema = new Schema({
  _id: {type: String, default: uuidv4()},
  idSeq: {
    seq: {type: String, required: true}, // Country, State and Dist Code and Year(2022) Moth(10) Day(10)
    desamCode: {type: String, required: false}, // Country Code: IND
    rastrCode: {type: String, required: false}, // TS
    year: {type: Number, required: true},
    month: {type: Number, required: true},
    day: {type: Number, required: true}
  },

  uType: {type: String, required: true}, // Guest User, Account User
  uId: {type: String, required: false}, // Ref: config.collCustsUsers / config.collCustsGsts
  fName: {type: String, required: false}, // Purti Peru - First Name
  lName: {type: String, required: false}, // Muddu Name - Last Name
  uMobCcNum: {type: String, required: false}, // Mobile Number with Country Code
  uEmID: {type: String, required: false}, // Email ID
  uRefUID: {type: String, required: false}, // Reference Unique ID

  at: {type: String, required: true, trim: true}, // App Type: Web App, Mobile App
  dt: {type: String, required: true, trim: true}, // Device Type: Desktop, Mobile, Tab
  dos: {type: String, required: true, trim: true}, // Device OS
  duId: {type: String, required: false, trim: true}, // Device Unique Id
  ma: {type: String, required: false}, // Mac Address
  ipa: {type: String, required: true, trim: true}, // IP Address
  ipv: {type: String, required: true, trim: true}, // IP Address
  bn: {type: String, required: false, trim: true}, // Browser Name
  bv: {type: String, required: false, trim: true}, // Browser Version
  ua: {type: String, required: true, trim: true}, // USer Agent
  ip: {type: Object, required: true},

  sType: {type: String, required: true}, // Support Type: Login, Booking, Payment, Ticket, Fare, Other
  sTicket: {type: String, required: true}, // Support Ticket: (CurrYear-2022)+Mob(Random 3Num)+(Day of Year 3digits)+Mob(Random 2Num)+(Time in sec 5digits)
  scName: {type: String, required: true}, // Support Contact Name/Person
  scMobCc: {type: String, required: false}, // Support Contact Mobile Country Code
  scMobNum: {type: String, required: false}, // Support Contact Mobile Number
  scMobCcNum: {type: String, required: false}, // Support Contact Mobile Number with Country Code
  scAltMobCc: {type: String, required: false}, // Support Contact Alternate Mobile Country Code
  scAltMobNum: {type: String, required: false}, // Support Contact Alternate Mobile Number
  scAltMobCcNum: {type: String, required: false}, // Support Contact Alternate Mobile Number with Country Code
  scEmID: {type: String, required: false}, // Support Contact Email ID
  scAltEmID: {type: String, required: false}, // Support Contact Alternate Email ID
  sMsg: {type: String, required: true},

  aaUser: {type: String, required: false}, // Admin Assigned UserRef: config.collAdminUsers
  aafName: {type: String, required: false}, // Purti Peru - First Name
  aalName: {type: String, required: false}, // Muddu Name - Last Name
  aauMobCcNum: {type: String, required: false}, // Mobile Number with Country Code
  aauEmID: {type: String, required: false}, // Email ID
  aauRefUID: {type: String, required: false}, // Reference Unique ID
  srNotes: {type: String, required: false}, // Support Resolved Notes
  cHoda: {type: String, required: true, trim: true}, // Customer Status: Active, Closed
  hoda: {type: String, required: true, trim: true}, // Support Ticket Status: Open, Assigned, Inprocess, Esculated, Hold, Completed, Closed

  delFlag: {type: Boolean, default: false}, // Deleted Flag
  cuType: {type: String, required: true}, // Created User Type
  cUser: {type: String, required: true, trim: true}, // Created Users._id
  cuName: {type: String, required: true}, // Created Users.pName
  cDtStr: {type: String, required: true}, // Date & Time String - Format = YYYY-MM-DD HH:mm:ss
  cDtNum: {type: Number, required: true}, // Date & Time Number
  uuType: {type: String, required: true}, // Updated User Type
  uUser: {type: String, required: true, trim: true}, // Updated Users._id
  uuName: {type: String, required: true}, // Updated Users.pName
  uDtStr: {type: String, required: true}, // Date & Time String - Format = YYYY-MM-DD HH:mm:ss
  uDtNum: {type: Number, required: true}, // Date & Time Number
}, {collection: config.collCustsSupportClsd});

schema.index({sTicket: 1}, {unique: true});
schema.index({delFlag: -1, uType: 1, uId: 1, cHoda: 1});
schema.index({delFlag: -1, sType: 1, hoda: 1});
schema.index({cDtNum: -1, uDtNum: -1});

module.exports = mongoose.model(config.collCustsSupportClsd, schema);
// --- End: Customers Support Closed Schema --- //
