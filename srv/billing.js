const cds = require( '@sap/cds' )

class BillingService extends cds.ApplicationService {
    async init () {

        // 1. Kết nối message broker, subscribe OrderSubmitted
        const messaging = await cds.connect.to( 'messaging' )

        messaging.on( 'OrderSubmitted', async msg => {
            try
            {
                const {orderId, total, itemCount, submittedAt, customer} = msg.data

                console.log( '[billing] Consumed OrderSubmitted from messaging:', orderId )

                const {BillingEventLog} = cds.entities
                const db = await cds.connect.to( 'db' )

                await db.run(
                    INSERT.into( BillingEventLog ).entries( {
                        ID: cds.utils.uuid(),
                        orderId,
                        total,
                        itemCount,
                        customer,
                        submittedAt,
                        receivedAt: new Date().toISOString()
                    } )
                )

                console.log( '[billing] Logged OrderSubmitted:', orderId )
            } catch( e )
            {
                console.error( '[billing] Failed to process OrderSubmitted:', e )
            }
        } )

        // 2. Expose action ping() qua HTTP
        this.on( 'ping', async req => {
            return {
                status: 'ok',
                now: new Date().toISOString(),
                note: 'BillingService is running and listening to messaging.'
            }
        } )

        // 3. Expose action getBillingLogs() qua HTTP
        this.on( 'getBillingLogs', async req => {
            const {BillingEvents} = this.entities
            // đơn giản nhất: SELECT * FROM BillingEvents ORDER BY receivedAt DESC (nếu cột đó tồn tại)
            const rows = await SELECT.from( BillingEvents ).orderBy( {receivedAt: 'desc'} )
            return rows
        } )

        return super.init()
    }
}

module.exports = {BillingService}
