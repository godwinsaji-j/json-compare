let differences = {
  added: [],
  removed: [],
  modified: [],
};
async function difference(json1, json2, path = "root") {
  if ((typeof json1 == "object" && !Array.isArray(json1)) ||(typeof json2 == "object" && !Array.isArray(json2))) {
    let allKeys = [...Object.keys(json1), ...Object.keys(json2)];
    for (let key of allKeys) {
      if (typeof json1?.[key] == "object" || typeof json2?.[key] == "object") {
        if(json1?.[key] == "object" && json2?.[key] != "object"){
            differences.removed.push({
                key:key,
                path:path       
            })
        }
        if(typeof json1?.[key] != "object" && typeof json2?.[key] == "object"){
            differences.added.push({
                key:key,
                path:path       
            })
        }
        path += "."+key
        await difference(json1?.[key], json1?.[key]);
      }
    }
  }
  if ((typeof json1 == "object" && Array.isArray(json1))) {
      let allKeys = [...json1,...json2]
      for(let n=0;n<allKeys.length;n++){
        await difference(json1[n],json2[n])
      }
  }
  if (typeof json1 != "object" && !Array.isArray(json1)){
      if(json1 != json2){
        differences.modified.push({
                path:path,
                json1Value:json1,
                json2Value:json2
            })
      }else{
        console.log("norm:same",json1)
      }
  }
}
// module.exports = { difference };
async  function main(){
  await difference({
  "openapi": "3.0.0",
  "info": {
    "title": "Sample API",
    "description": "A simple API to demonstrate OAS conversion",
    "version": "1.0.0"
  },
  "paths": {
    "/hello": {
      "get": {
        "summary": "Returns a greeting",
        "responses": {
          "200": {
            "description": "A successful response",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "message": {
                      "type": "string"
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
},{
  "openapi": "3.0.0",
  "info": {
    "title": "Sample API",
    "description": "A simple API to demonstrate OAS conversion",
    "version": "1.0.0"
  },
  "paths": {
    "/hello": {
      "get": {
        "summary": "Returns a greeting",
        "responses": {
          "200": {
            "description": "A successful response",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "message": {
                      "type": "string",
                      "name": "godwin"
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
})
console.log("difference",differences)
}

main()