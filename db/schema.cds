namespace shop;

entity BillingEventLog {
    key ID          : UUID;
        orderId     : UUID;
        total       : Decimal(15, 2);
        itemCount   : Integer;
        customer    : String;
        submittedAt : Timestamp;
        receivedAt  : Timestamp;
}
