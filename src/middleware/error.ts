import { Request, Response, NextFunction } from 'express';

export function errorHandler(err: Error, req: Request, res: Response, next: NextFunction) {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
};

export function customResponseFormattor(req: Request, res: Response, next: NextFunction) {
  
  // check something specific in req body, and update the response
  const originalJson = res.json
  res.json = function(wrappedData: any) {
    return originalJson.call(this, {
        status: "ok",
        data: wrappedData,
        timeStamp: new Date().toISOString()

    })
  }
  next()
};



