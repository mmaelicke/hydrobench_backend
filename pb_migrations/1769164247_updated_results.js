/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_250649598")

  // update collection data
  unmarshal({
    "indexes": []
  }, collection)

  // add field
  collection.fields.addAt(6, new Field({
    "hidden": false,
    "id": "json3740358174",
    "maxSize": 0,
    "name": "origin",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "json"
  }))

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_250649598")

  // update collection data
  unmarshal({
    "indexes": [
      "CREATE UNIQUE INDEX `idx_MLvJGUnCsD` ON `results` (\n  `dataset`,\n  `model`,\n  `study`,\n  `metric`\n)"
    ]
  }, collection)

  // remove field
  collection.fields.removeById("json3740358174")

  return app.save(collection)
})
