/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_2280736281")

  // update collection data
  unmarshal({
    "viewQuery": "SELECT \n    r.id,\n    r.score,\n  d.id as dataset_id,\n    d.title AS dataset_title,\n    d.description AS dataset_description,\n    d.year AS dataset_year,\n    d.paper_doi AS dataset_paper_doi,\n    d.paper_title AS dataset_paper_title,\n    m.title AS model_title,\n    m.family AS model_family,\n    m.architecture AS model_architecture,\n    m.url AS model_url,\n    s.title AS study_title,\n    s.year AS study_year,\n    s.doi AS study_doi,\n    s.authors AS study_authors,\n    s.journal AS study_journal,\n    mt.short AS metric_short,\n    r.created,\n    r.updated\nFROM results r\nINNER JOIN benchmark_dataset d ON r.dataset = d.id\nINNER JOIN models m ON r.model = m.id\nINNER JOIN studies s ON r.study = s.id\nINNER JOIN metrics mt ON r.metric = mt.id;"
  }, collection)

  // remove field
  collection.fields.removeById("_clone_lYnK")

  // remove field
  collection.fields.removeById("_clone_6Jhr")

  // remove field
  collection.fields.removeById("_clone_CB6F")

  // remove field
  collection.fields.removeById("_clone_C9Zv")

  // remove field
  collection.fields.removeById("_clone_4JLQ")

  // remove field
  collection.fields.removeById("_clone_Sg3v")

  // remove field
  collection.fields.removeById("_clone_ifyE")

  // remove field
  collection.fields.removeById("_clone_Yodp")

  // remove field
  collection.fields.removeById("_clone_tex6")

  // remove field
  collection.fields.removeById("_clone_9Sdq")

  // remove field
  collection.fields.removeById("_clone_mZvx")

  // remove field
  collection.fields.removeById("_clone_GRcU")

  // remove field
  collection.fields.removeById("_clone_suXK")

  // remove field
  collection.fields.removeById("_clone_jRRB")

  // remove field
  collection.fields.removeById("_clone_JwI2")

  // remove field
  collection.fields.removeById("_clone_yrgq")

  // remove field
  collection.fields.removeById("_clone_OK3N")

  // remove field
  collection.fields.removeById("_clone_htPV")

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
  collection.fields.addAt(2, new Field({
    "cascadeDelete": false,
    "collectionId": "pbc_369398181",
    "hidden": false,
    "id": "relation3564907803",
    "maxSelect": 1,
    "minSelect": 0,
    "name": "dataset_id",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "relation"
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

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_2280736281")

  // update collection data
  unmarshal({
    "viewQuery": "SELECT \n    r.id,\n    r.score,\n    d.title AS dataset_title,\n    d.description AS dataset_description,\n    d.year AS dataset_year,\n    d.paper_doi AS dataset_paper_doi,\n    d.paper_title AS dataset_paper_title,\n    m.title AS model_title,\n    m.family AS model_family,\n    m.architecture AS model_architecture,\n    m.url AS model_url,\n    s.title AS study_title,\n    s.year AS study_year,\n    s.doi AS study_doi,\n    s.authors AS study_authors,\n    s.journal AS study_journal,\n    mt.short AS metric_short,\n    r.created,\n    r.updated\nFROM results r\nINNER JOIN benchmark_dataset d ON r.dataset = d.id\nINNER JOIN models m ON r.model = m.id\nINNER JOIN studies s ON r.study = s.id\nINNER JOIN metrics mt ON r.metric = mt.id;"
  }, collection)

  // add field
  collection.fields.addAt(1, new Field({
    "hidden": false,
    "id": "_clone_lYnK",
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
  collection.fields.addAt(2, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_6Jhr",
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
  collection.fields.addAt(3, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_CB6F",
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
  collection.fields.addAt(4, new Field({
    "hidden": false,
    "id": "_clone_C9Zv",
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
  collection.fields.addAt(5, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_4JLQ",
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
  collection.fields.addAt(6, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_Sg3v",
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
  collection.fields.addAt(7, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_ifyE",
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
  collection.fields.addAt(8, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_Yodp",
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
  collection.fields.addAt(9, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_tex6",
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
  collection.fields.addAt(10, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_9Sdq",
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
  collection.fields.addAt(11, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_mZvx",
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
  collection.fields.addAt(12, new Field({
    "hidden": false,
    "id": "_clone_GRcU",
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
  collection.fields.addAt(13, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_suXK",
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
  collection.fields.addAt(14, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_jRRB",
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
  collection.fields.addAt(15, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_JwI2",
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
  collection.fields.addAt(16, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_yrgq",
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
  collection.fields.addAt(17, new Field({
    "hidden": false,
    "id": "_clone_OK3N",
    "name": "created",
    "onCreate": true,
    "onUpdate": false,
    "presentable": false,
    "system": false,
    "type": "autodate"
  }))

  // add field
  collection.fields.addAt(18, new Field({
    "hidden": false,
    "id": "_clone_htPV",
    "name": "updated",
    "onCreate": true,
    "onUpdate": true,
    "presentable": false,
    "system": false,
    "type": "autodate"
  }))

  // remove field
  collection.fields.removeById("_clone_ehL2")

  // remove field
  collection.fields.removeById("relation3564907803")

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

  return app.save(collection)
})
