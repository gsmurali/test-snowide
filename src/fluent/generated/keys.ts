import "@servicenow/sdk/global";

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                        "cs0": {
                            "table": "sys_script_client",
                            "id": "90a7598e361d41249ca67c3150e58ba1"
                        },
                        "src_server_script_js": {
                            "table": "sys_module",
                            "id": "338973ad53114ef083c99b6b358b1efe"
                        },
                        "br0": {
                            "table": "sys_script",
                            "id": "2c7a86e427c64af79493b1b45e8af268"
                        },
                        "package_json": {
                            "table": "sys_module",
                            "id": "4b2c0f9d36494003beece1babb5b1af0"
                        }
                    };
            }
        }
    }
}
