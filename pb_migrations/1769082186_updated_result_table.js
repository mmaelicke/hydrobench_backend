/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_2280736281")

  // update collection data
  unmarshal({
    "viewQuery": "SELECT \n    r.id,\n    r.score,\n    d.title AS dataset_title,\n    d.description AS dataset_description,\n    d.year AS dataset_year,\n    d.paper_doi AS dataset_paper_doi,\n    d.paper_title AS dataset_paper_title,\n    m.title AS model_title,\n    m.family AS model_family,\n    m.architecture AS model_architecture,\n    m.url AS model_url,\n    s.title AS study_title,\n    s.year AS study_year,\n    s.doi AS study_doi,\n    s.authors AS study_authors,\n    s.journal AS study_journal,\n    mt.short AS metric_short,\n    r.created,\n    r.updated\nFROM results r\nINNER JOIN benchmark_dataset d ON r.dataset = d.id\nINNER JOIN models m ON r.model = m.id\nINNER JOIN studies s ON r.study = s.id\nINNER JOIN metrics mt ON r.metric = mt.id;"
  }, collection)

  // remove field
  collection.fields.removeById("_clone_RlnK")

  // remove field
  collection.fields.removeById("_clone_bcHn")

  // remove field
  collection.fields.removeById("_clone_7tZY")

  // remove field
  collection.fields.removeById("relation3564907803")

  // remove field
  collection.fields.removeById("_clone_dkT2")

  // remove field
  collection.fields.removeById("_clone_N7mM")

  // remove field
  collection.fields.removeById("_clone_QZ3d")

  // remove field
  collection.fields.removeById("_clone_P2gL")

  // remove field
  collection.fields.removeById("_clone_nsBW")

  // remove field
  collection.fields.removeById("relation2037757927")

  // remove field
  collection.fields.removeById("_clone_E3Rf")

  // remove field
  collection.fields.removeById("_clone_vrE9")

  // remove field
  collection.fields.removeById("_clone_GZ4s")

  // remove field
  collection.fields.removeById("_clone_8PyB")

  // remove field
  collection.fields.removeById("relation3887072233")

  // remove field
  collection.fields.removeById("_clone_8Meb")

  // remove field
  collection.fields.removeById("_clone_eclh")

  // remove field
  collection.fields.removeById("_clone_z5fn")

  // remove field
  collection.fields.removeById("_clone_qnNS")

  // remove field
  collection.fields.removeById("_clone_92QB")

  // remove field
  collection.fields.removeById("_clone_MLUk")

  // remove field
  collection.fields.removeById("relation2840778115")

  // remove field
  collection.fields.removeById("_clone_M4Lu")

  // remove field
  collection.fields.removeById("_clone_emhv")

  // remove field
  collection.fields.removeById("_clone_Ngky")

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

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_2280736281")

  // update collection data
  unmarshal({
    "viewQuery": "SELECT \n    r.id,\n    r.score,\n    r.created,\n    r.updated,\n    -- Dataset fields\n    d.id AS dataset_id,\n    d.title AS dataset_title,\n    d.description AS dataset_description,\n    d.year AS dataset_year,\n    d.paper_doi AS dataset_paper_doi,\n    d.paper_title AS dataset_paper_title,\n    -- Model fields\n    m.id AS model_id,\n    m.title AS model_title,\n    m.family AS model_family,\n    m.architecture AS model_architecture,\n    m.url AS model_url,\n    -- Study fields\n    s.id AS study_id,\n    s.title AS study_title,\n    s.description AS study_description,\n    s.year AS study_year,\n    s.doi AS study_doi,\n    s.authors AS study_authors,\n    s.journal AS study_journal,\n    -- Metric fields\n    mt.id AS metric_id,\n    mt.short AS metric_short,\n    mt.title AS metric_title,\n    mt.description AS metric_description\nFROM results r\nINNER JOIN benchmark_dataset d ON r.dataset = d.id\nINNER JOIN models m ON r.model = m.id\nINNER JOIN studies s ON r.study = s.id\nINNER JOIN metrics mt ON r.metric = mt.id;"
  }, collection)

  // add field
  collection.fields.addAt(1, new Field({
    "hidden": false,
    "id": "_clone_RlnK",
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
    "hidden": false,
    "id": "_clone_bcHn",
    "name": "created",
    "onCreate": true,
    "onUpdate": false,
    "presentable": false,
    "system": false,
    "type": "autodate"
  }))

  // add field
  collection.fields.addAt(3, new Field({
    "hidden": false,
    "id": "_clone_7tZY",
    "name": "updated",
    "onCreate": true,
    "onUpdate": true,
    "presentable": false,
    "system": false,
    "type": "autodate"
  }))

  // add field
  collection.fields.addAt(4, new Field({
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
  collection.fields.addAt(5, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_dkT2",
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
  collection.fields.addAt(6, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_N7mM",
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
  collection.fields.addAt(7, new Field({
    "hidden": false,
    "id": "_clone_QZ3d",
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
  collection.fields.addAt(8, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_P2gL",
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
  collection.fields.addAt(9, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_nsBW",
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
  collection.fields.addAt(10, new Field({
    "cascadeDelete": false,
    "collectionId": "pbc_3552922951",
    "hidden": false,
    "id": "relation2037757927",
    "maxSelect": 1,
    "minSelect": 0,
    "name": "model_id",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "relation"
  }))

  // add field
  collection.fields.addAt(11, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_E3Rf",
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
  collection.fields.addAt(12, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_vrE9",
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
  collection.fields.addAt(13, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_GZ4s",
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
  collection.fields.addAt(14, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_8PyB",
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
  collection.fields.addAt(15, new Field({
    "cascadeDelete": false,
    "collectionId": "pbc_1392141781",
    "hidden": false,
    "id": "relation3887072233",
    "maxSelect": 1,
    "minSelect": 0,
    "name": "study_id",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "relation"
  }))

  // add field
  collection.fields.addAt(16, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_8Meb",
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
  collection.fields.addAt(17, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_eclh",
    "max": 0,
    "min": 0,
    "name": "study_description",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(18, new Field({
    "hidden": false,
    "id": "_clone_z5fn",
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
  collection.fields.addAt(19, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_qnNS",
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
  collection.fields.addAt(20, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_92QB",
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
  collection.fields.addAt(21, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_MLUk",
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
  collection.fields.addAt(22, new Field({
    "cascadeDelete": false,
    "collectionId": "pbc_3017397517",
    "hidden": false,
    "id": "relation2840778115",
    "maxSelect": 1,
    "minSelect": 0,
    "name": "metric_id",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "relation"
  }))

  // add field
  collection.fields.addAt(23, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_M4Lu",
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
  collection.fields.addAt(24, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_emhv",
    "max": 0,
    "min": 0,
    "name": "metric_title",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(25, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_Ngky",
    "max": 0,
    "min": 0,
    "name": "metric_description",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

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

  return app.save(collection)
})
