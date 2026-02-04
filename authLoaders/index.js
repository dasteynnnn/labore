const fs = require('fs')

const loader = {
    init: (express, app) => {
        return new Promise((resolve, reject) => {
            try {
                let tmp = {}
                let loaders = []
                fs.readdirSync('./authLoaders/').forEach(file => {
                    if (file.toUpperCase() !== 'INDEX.JS') {
                        let _loader = file.replace('.js', '')
                        tmp[_loader] = require(`../authLoaders/${_loader}`)
                        loaders.push(tmp[_loader].init(express, app))
                    }
                })

                Promise.all((loaders)).then(result => {
                    resolve(Object.assign({}, ...result))
                })
            } catch (e) {
                reject(e)
            }
        })
    }
}

module.exports = loader