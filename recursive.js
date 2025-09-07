function compareJSON(json1, json2, path = '', changes = { added: [], removed: [], modified: [] }) {
  const keys1 = json1 && typeof json1 === 'object' ? Object.keys(json1) : [];
  const keys2 = json2 && typeof json2 === 'object' ? Object.keys(json2) : [];

  const allKeys = new Set([...keys1, ...keys2]);

  allKeys.forEach(key => {
    const val1 = json1?.[key];
    const val2 = json2?.[key];
    const currentPath = path ? `${path}.${key}` : key;

    if (!(key in json1)) {
      changes.added.push(currentPath);
    } else if (!(key in json2)) {
      changes.removed.push(currentPath);
    } else if (typeof val1 === 'object' && val1 !== null && typeof val2 === 'object' && val2 !== null) {
      compareJSON(val1, val2, currentPath, changes);
    } else if (val1 !== val2) {
      changes.modified.push({ path: currentPath, from: val1, to: val2 });
    }
  });

  return changes;
}


console.log(compareJSON({
  "info": {
    "title": "My API",
    "version": "1.0.0"
  },
  "paths": {
    "/hello": {
      "get": {
        "summary": "Returns a greeting",
        "responses": {
          "200": {
            "description": "Successful response"
          }
        }
      }
    }
  }
},
{
  "info": {
    "title": "My API",
    "version": "1.1.0",
    "description": "An updated API with new endpoints"
  },
  "paths": {
    "/hello": {
      "get": {
        "summary": "Returns a personalized greeting",
        "responses": {
          "200": {
            "description": "Successful response"
          },
          "400": {
            "description": "Bad request"
          }
        }
      }
    },
    "/goodbye": {
      "post": {
        "summary": "Sends a farewell",
        "responses": {
          "201": {
            "description": "Farewell sent"
          }
        }
      }
    }
  }
}))