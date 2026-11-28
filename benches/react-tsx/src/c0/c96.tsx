import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component289 } from '../c2/c289';
import { Component290 } from '../c2/c290';
import { Component291 } from '../c2/c291';

interface Item96<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode96 { Compact, Expanded, Hidden }

export interface Component96Props extends BaseProps {
  label?: string;
  initialMode?: Mode96;
  children?: ReactNode;
}

function computeItems96(seed: number, size: number): Item96[] {
  const items: Item96[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 141) % 997 });
  }
  return items;
}

function statusLabel(status: Status): string {
  switch (status) {
    case Status.Idle: return 'Idle';
    case Status.Loading: return 'Loading…';
    case Status.Ready: return 'Ready';
    case Status.Error: return 'Error';
    default: return assertNever(status);
  }
}

export function Component96({ id, depth, className, onSelect, label = 'Component 96', initialMode = Mode96.Compact }: Component96Props) {
  const [mode, setMode] = useState<Mode96>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems96(141, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode96.Compact ? Mode96.Expanded : Mode96.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode96.Hidden) return null;

  return (
    <section className={classNames('component-96', className, mode === Mode96.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode96.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component289 id={id + '-289'} depth={depth + 1} onSelect={onSelect} />
        <Component290 id={id + '-290'} depth={depth + 1} onSelect={onSelect} />
        <Component291 id={id + '-291'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
