import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1288 } from '../c12/c1288';
import { Component1289 } from '../c12/c1289';
import { Component1290 } from '../c12/c1290';

interface Item429<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode429 { Compact, Expanded, Hidden }

export interface Component429Props extends BaseProps {
  label?: string;
  initialMode?: Mode429;
  children?: ReactNode;
}

function computeItems429(seed: number, size: number): Item429[] {
  const items: Item429[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 453) % 997 });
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

export function Component429({ id, depth, className, onSelect, label = 'Component 429', initialMode = Mode429.Compact }: Component429Props) {
  const [mode, setMode] = useState<Mode429>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems429(453, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode429.Compact ? Mode429.Expanded : Mode429.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode429.Hidden) return null;

  return (
    <section className={classNames('component-429', className, mode === Mode429.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode429.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1288 id={id + '-1288'} depth={depth + 1} onSelect={onSelect} />
        <Component1289 id={id + '-1289'} depth={depth + 1} onSelect={onSelect} />
        <Component1290 id={id + '-1290'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
