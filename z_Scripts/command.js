function rawCommand(){
    return "<% tp.user.SCRIPT.METHOD(PARAMS) %>";
}

module.exports = {
    baseCommand: () => rawCommand()
};