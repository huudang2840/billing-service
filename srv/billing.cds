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

    // Action test sống/chết
    action ping()           returns {
        status : String;
        now : Timestamp;
        note : String;
    };

    // Action debug: đọc log event đã consume
    action getBillingLogs() returns many BillingEvents;
}
