/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_2280736281")

  // update collection data
  unmarshal({
    "listRule": "",
    "viewRule": ""
  }, collection)

  // remove field
  collection.fields.removeById("_clone_ehL2")

  // remove field
  collection.fields.removeById("_clone_X8QV")

  // remove field
  collection.fields.removeById("_clone_yK1c")

  // remove field
  collection.fields.removeById("_clone_ZM5o")

  // remove field
  collection.fields.removeById("_clone_AvO5")

  // remove field
  collection.fields.removeById("_clone_Jjok")

  // remove field
  collection.fields.removeById("_clone_yT8a")

  // remove field
  collection.fields.removeById("_clone_IsfC")

  // remove field
  collection.fields.removeById("_clone_9iF6")

  // remove field
  collection.fields.removeById("_clone_QEUY")

  // remove field
  collection.fields.removeById("_clone_KfPW")

  // remove field
  collection.fields.removeById("_clone_u7BJ")

  // remove field
  collection.fields.removeById("_clone_QlrD")

  // remove field
  collection.fields.removeById("_clone_qPlB")

  // remove field
  collection.fields.removeById("_clone_4uCc")

  // remove field
  collection.fields.removeById("_clone_dRsK")

  // remove field
  collection.fields.removeById("_clone_kvGr")

  // remove field
  collection.fields.removeById("_clone_0oQ4")

  // add field
  collection.fields.addAt(1, new Field({
    "hidden": false,
    "id": "_clone_67PF",
    "max": null,
    "min": null,
    "name": "score",
    "onlyInt": false,
    "presentable": false,
    "required": true,
    "system": false,
    "type": "number"
  }))

  // add field
  collection.fields.addAt(3, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_JltF",
    "max": 0,
    "min": 0,
    "name": "dataset_title",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": true,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(4, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_VR1I",
    "max": 0,
    "min": 0,
    "name": "dataset_description",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(5, new Field({
    "hidden": false,
    "id": "_clone_GilE",
    "max": null,
    "min": null,
    "name": "dataset_year",
    "onlyInt": false,
    "presentable": false,
    "required": false,
    "system": false,
    "type": "number"
  }))

  // add field
  collection.fields.addAt(6, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_OfTI",
    "max": 0,
    "min": 0,
    "name": "dataset_paper_doi",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(7, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_AVGE",
    "max": 0,
    "min": 0,
    "name": "dataset_paper_title",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(8, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_9G5P",
    "max": 0,
    "min": 0,
    "name": "model_title",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(9, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_i9r4",
    "max": 0,
    "min": 0,
    "name": "model_family",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(10, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_YC6l",
    "max": 0,
    "min": 0,
    "name": "model_architecture",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(11, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_zFNp",
    "max": 0,
    "min": 0,
    "name": "model_url",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(12, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_QBt5",
    "max": 0,
    "min": 0,
    "name": "study_title",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": true,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(13, new Field({
    "hidden": false,
    "id": "_clone_gbY0",
    "max": null,
    "min": null,
    "name": "study_year",
    "onlyInt": false,
    "presentable": false,
    "required": false,
    "system": false,
    "type": "number"
  }))

  // add field
  collection.fields.addAt(14, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_FvlF",
    "max": 0,
    "min": 0,
    "name": "study_doi",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(15, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_Neg7",
    "max": 0,
    "min": 0,
    "name": "study_authors",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(16, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_uXma",
    "max": 0,
    "min": 0,
    "name": "study_journal",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(17, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_x6o6",
    "max": 0,
    "min": 0,
    "name": "metric_short",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": true,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(18, new Field({
    "hidden": false,
    "id": "_clone_4ePr",
    "name": "created",
    "onCreate": true,
    "onUpdate": false,
    "presentable": false,
    "system": false,
    "type": "autodate"
  }))

  // add field
  collection.fields.addAt(19, new Field({
    "hidden": false,
    "id": "_clone_rzHb",
    "name": "updated",
    "onCreate": true,
    "onUpdate": true,
    "presentable": false,
    "system": false,
    "type": "autodate"
  }))

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_2280736281")

  // update collection data
  unmarshal({
    "listRule": null,
    "viewRule": null
  }, collection)

  // add field
  collection.fields.addAt(1, new Field({
    "hidden": false,
    "id": "_clone_ehL2",
    "max": null,
    "min": null,
    "name": "score",
    "onlyInt": false,
    "presentable": false,
    "required": true,
    "system": false,
    "type": "number"
  }))

  // add field
  collection.fields.addAt(3, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_X8QV",
    "max": 0,
    "min": 0,
    "name": "dataset_title",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": true,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(4, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_yK1c",
    "max": 0,
    "min": 0,
    "name": "dataset_description",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(5, new Field({
    "hidden": false,
    "id": "_clone_ZM5o",
    "max": null,
    "min": null,
    "name": "dataset_year",
    "onlyInt": false,
    "presentable": false,
    "required": false,
    "system": false,
    "type": "number"
  }))

  // add field
  collection.fields.addAt(6, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_AvO5",
    "max": 0,
    "min": 0,
    "name": "dataset_paper_doi",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(7, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_Jjok",
    "max": 0,
    "min": 0,
    "name": "dataset_paper_title",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(8, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_yT8a",
    "max": 0,
    "min": 0,
    "name": "model_title",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(9, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_IsfC",
    "max": 0,
    "min": 0,
    "name": "model_family",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(10, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_9iF6",
    "max": 0,
    "min": 0,
    "name": "model_architecture",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(11, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_QEUY",
    "max": 0,
    "min": 0,
    "name": "model_url",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(12, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_KfPW",
    "max": 0,
    "min": 0,
    "name": "study_title",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": true,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(13, new Field({
    "hidden": false,
    "id": "_clone_u7BJ",
    "max": null,
    "min": null,
    "name": "study_year",
    "onlyInt": false,
    "presentable": false,
    "required": false,
    "system": false,
    "type": "number"
  }))

  // add field
  collection.fields.addAt(14, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_QlrD",
    "max": 0,
    "min": 0,
    "name": "study_doi",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(15, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_qPlB",
    "max": 0,
    "min": 0,
    "name": "study_authors",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(16, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_4uCc",
    "max": 0,
    "min": 0,
    "name": "study_journal",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(17, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_dRsK",
    "max": 0,
    "min": 0,
    "name": "metric_short",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": true,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(18, new Field({
    "hidden": false,
    "id": "_clone_kvGr",
    "name": "created",
    "onCreate": true,
    "onUpdate": false,
    "presentable": false,
    "system": false,
    "type": "autodate"
  }))

  // add field
  collection.fields.addAt(19, new Field({
    "hidden": false,
    "id": "_clone_0oQ4",
    "name": "updated",
    "onCreate": true,
    "onUpdate": true,
    "presentable": false,
    "system": false,
    "type": "autodate"
  }))

  // remove field
  collection.fields.removeById("_clone_67PF")

  // remove field
  collection.fields.removeById("_clone_JltF")

  // remove field
  collection.fields.removeById("_clone_VR1I")

  // remove field
  collection.fields.removeById("_clone_GilE")

  // remove field
  collection.fields.removeById("_clone_OfTI")

  // remove field
  collection.fields.removeById("_clone_AVGE")

  // remove field
  collection.fields.removeById("_clone_9G5P")

  // remove field
  collection.fields.removeById("_clone_i9r4")

  // remove field
  collection.fields.removeById("_clone_YC6l")

  // remove field
  collection.fields.removeById("_clone_zFNp")

  // remove field
  collection.fields.removeById("_clone_QBt5")

  // remove field
  collection.fields.removeById("_clone_gbY0")

  // remove field
  collection.fields.removeById("_clone_FvlF")

  // remove field
  collection.fields.removeById("_clone_Neg7")

  // remove field
  collection.fields.removeById("_clone_uXma")

  // remove field
  collection.fields.removeById("_clone_x6o6")

  // remove field
  collection.fields.removeById("_clone_4ePr")

  // remove field
  collection.fields.removeById("_clone_rzHb")

  return app.save(collection)
})
