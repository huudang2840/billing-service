using shop from '../db/schema';

service BillingService {

    event OrderSubmitted {
        orderId     : UUID;
        total       : Decimal(15, 2);
        itemCount   : Integer;
        customer    : String;
        submittedAt : Timestamp;
    };

    @readonly
    entity BillingEvents as projection on shop.BillingEventLog;

    // Simple health check action
    action ping()           returns {
        status : String;
        now : Timestamp;
        note : String;
    };

    // Action to retrieve all billing logs
    action getBillingLogs() returns many BillingEvents;
}
