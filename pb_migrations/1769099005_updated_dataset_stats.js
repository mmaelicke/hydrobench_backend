/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_949139584")

  // update collection data
  unmarshal({
    "viewQuery": "SELECT \n    d.id,\n    d.title,\n    d.short,\n    d.description,\n    d.year,\n    d.paper_doi,\n    d.paper_title,\n    d.created,\n    d.updated,\n    COUNT(DISTINCT r.study) AS study_count,\n    COUNT(r.id) AS result_count\nFROM benchmark_dataset d\nLEFT JOIN results r ON r.dataset = d.id\nGROUP BY d.id, d.title, d.description, d.year, d.paper_doi, d.paper_title, d.created, d.updated;"
  }, collection)

  // remove field
  collection.fields.removeById("_clone_qD6N")

  // remove field
  collection.fields.removeById("_clone_Y2to")

  // remove field
  collection.fields.removeById("_clone_LRct")

  // remove field
  collection.fields.removeById("_clone_1aN4")

  // remove field
  collection.fields.removeById("_clone_dmA2")

  // remove field
  collection.fields.removeById("_clone_q41A")

  // remove field
  collection.fields.removeById("_clone_dV81")

  // add field
  collection.fields.addAt(1, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_nzDC",
    "max": 0,
    "min": 0,
    "name": "title",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": true,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(2, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_7uAO",
    "max": 0,
    "min": 0,
    "name": "short",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(3, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_AE69",
    "max": 0,
    "min": 0,
    "name": "description",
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
    "id": "_clone_kpoe",
    "max": null,
    "min": null,
    "name": "year",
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
    "id": "_clone_NbJc",
    "max": 0,
    "min": 0,
    "name": "paper_doi",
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
    "id": "_clone_e0lv",
    "max": 0,
    "min": 0,
    "name": "paper_title",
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
    "id": "_clone_ovUU",
    "name": "created",
    "onCreate": true,
    "onUpdate": false,
    "presentable": false,
    "system": false,
    "type": "autodate"
  }))

  // add field
  collection.fields.addAt(8, new Field({
    "hidden": false,
    "id": "_clone_xNdY",
    "name": "updated",
    "onCreate": true,
    "onUpdate": true,
    "presentable": false,
    "system": false,
    "type": "autodate"
  }))

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_949139584")

  // update collection data
  unmarshal({
    "viewQuery": "SELECT \n    d.id,\n    d.title,\n    d.description,\n    d.year,\n    d.paper_doi,\n    d.paper_title,\n    d.created,\n    d.updated,\n    COUNT(DISTINCT r.study) AS study_count,\n    COUNT(r.id) AS result_count\nFROM benchmark_dataset d\nLEFT JOIN results r ON r.dataset = d.id\nGROUP BY d.id, d.title, d.description, d.year, d.paper_doi, d.paper_title, d.created, d.updated;"
  }, collection)

  // add field
  collection.fields.addAt(1, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_qD6N",
    "max": 0,
    "min": 0,
    "name": "title",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": true,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(2, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_Y2to",
    "max": 0,
    "min": 0,
    "name": "description",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(3, new Field({
    "hidden": false,
    "id": "_clone_LRct",
    "max": null,
    "min": null,
    "name": "year",
    "onlyInt": false,
    "presentable": false,
    "required": false,
    "system": false,
    "type": "number"
  }))

  // add field
  collection.fields.addAt(4, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_1aN4",
    "max": 0,
    "min": 0,
    "name": "paper_doi",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(5, new Field({
    "autogeneratePattern": "",
    "hidden": false,
    "id": "_clone_dmA2",
    "max": 0,
    "min": 0,
    "name": "paper_title",
    "pattern": "",
    "presentable": false,
    "primaryKey": false,
    "required": false,
    "system": false,
    "type": "text"
  }))

  // add field
  collection.fields.addAt(6, new Field({
    "hidden": false,
    "id": "_clone_q41A",
    "name": "created",
    "onCreate": true,
    "onUpdate": false,
    "presentable": false,
    "system": false,
    "type": "autodate"
  }))

  // add field
  collection.fields.addAt(7, new Field({
    "hidden": false,
    "id": "_clone_dV81",
    "name": "updated",
    "onCreate": true,
    "onUpdate": true,
    "presentable": false,
    "system": false,
    "type": "autodate"
  }))

  // remove field
  collection.fields.removeById("_clone_nzDC")

  // remove field
  collection.fields.removeById("_clone_7uAO")

  // remove field
  collection.fields.removeById("_clone_AE69")

  // remove field
  collection.fields.removeById("_clone_kpoe")

  // remove field
  collection.fields.removeById("_clone_NbJc")

  // remove field
  collection.fields.removeById("_clone_e0lv")

  // remove field
  collection.fields.removeById("_clone_ovUU")

  // remove field
  collection.fields.removeById("_clone_xNdY")

  return app.save(collection)
})
