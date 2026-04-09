export function updateStatus({request, response, database}){
    const { id } = request.params

    database.update("ticks", id, { status: "closed"})

    return response.end("ok")
}