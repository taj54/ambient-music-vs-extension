// routes.ts

import * as fs from 'fs';
import * as path from 'path';
import { IncomingMessage, ServerResponse } from 'http';
import { playlistManager } from '../services';
import { getMimeType, logger } from '../utils';

/**
 * Handles incoming HTTP requests based on the requested URL.
 *
 * @param req IncomingMessage
 * @param res ServerResponse
 * @param extensionPath Root directory of the extension
 */
export function handleRequest(
  req: IncomingMessage,
  res: ServerResponse,
  extensionPath: string
): void {
  const urlPath = decodeURIComponent(req.url?.split('?')[0] || '/');

  logger.debug(`Incoming HTTP request: ${req.method} ${urlPath}`);

  switch (urlPath) {
    case '/':
    case '/client.html':
      return serveClientHtml(extensionPath, res);


    default:
      if (urlPath.startsWith('/media/')) {
        return serveStaticFile(extensionPath, urlPath, res);
      } else {
        res.writeHead(404);
        res.end('Not Found');
        logger.debug(`404 Not Found: ${urlPath}`);
      }
  }
}

function serveClientHtml(extensionPath: string, res: ServerResponse): void {
  const clientHtmlPath = path.join(extensionPath, 'media', 'client.html');

  fs.readFile(clientHtmlPath, 'utf8', (err, data) => {
    if (err) {
      logger.debug(`Error loading client.html: ${err.message}`);
      res.writeHead(500);
      res.end('Internal Server Error');
      return;
    }
    const html = data.replace(/{{VIDEO_URL}}/g, playlistManager.getCurrentTrack());
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(html);
    logger.debug('Served client.html successfully.');
  });
}

function serveStaticFile(
  extensionPath: string,
  urlPath: string,
  res: ServerResponse
): void {
  const mediaRoot = path.resolve(extensionPath, 'media');
  const requestedPath = urlPath.replace(/^\/media\//, '');
  const normalizedRequestedPath = requestedPath.replace(/\\/g, '/');

  if (
    !normalizedRequestedPath ||
    path.isAbsolute(normalizedRequestedPath) ||
    normalizedRequestedPath.split('/').includes('..')
  ) {
    logger.debug(`Blocked invalid static file path: ${urlPath}`);
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  const filePath = path.resolve(mediaRoot, normalizedRequestedPath);

  fs.realpath(mediaRoot, (rootErr, realMediaRoot) => {
    if (rootErr) {
      logger.debug(`Error resolving media root: ${mediaRoot}, ${rootErr.message}`);
      res.writeHead(500);
      res.end('Internal Server Error');
      return;
    }

    fs.realpath(filePath, (pathErr, realFilePath) => {
      if (pathErr) {
        logger.debug(`Error resolving static file path: ${filePath}, ${pathErr.message}`);
        res.writeHead(404);
        res.end('Not Found');
        return;
      }

      if (
        realFilePath !== realMediaRoot &&
        !realFilePath.startsWith(realMediaRoot + path.sep)
      ) {
        logger.debug(`Blocked path traversal attempt: ${urlPath} -> ${realFilePath}`);
        res.writeHead(403);
        res.end('Forbidden');
        return;
      }

      const ext = path.extname(realFilePath);
      const contentType = getMimeType(ext);

      fs.readFile(realFilePath, (err, content) => {
        if (err) {
          logger.debug(`Error serving static file: ${realFilePath}, ${err.message}`);
          res.writeHead(404);
          res.end('Not Found');
          return;
        }

        res.writeHead(200, { 'Content-Type': contentType });
        res.end(content);
        logger.debug(`Served static file: ${realFilePath}`);
      });
    });
  });
}