import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1372 } from '../c13/c1372';
import { Component1373 } from '../c13/c1373';
import { Component1374 } from '../c13/c1374';

interface Item457<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode457 { Compact, Expanded, Hidden }

export interface Component457Props extends BaseProps {
  label?: string;
  initialMode?: Mode457;
  children?: ReactNode;
}

function computeItems457(seed: number, size: number): Item457[] {
  const items: Item457[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 709) % 997 });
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

export function Component457({ id, depth, className, onSelect, label = 'Component 457', initialMode = Mode457.Compact }: Component457Props) {
  const [mode, setMode] = useState<Mode457>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems457(709, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode457.Compact ? Mode457.Expanded : Mode457.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode457.Hidden) return null;

  return (
    <section className={classNames('component-457', className, mode === Mode457.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode457.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1372 id={id + '-1372'} depth={depth + 1} onSelect={onSelect} />
        <Component1373 id={id + '-1373'} depth={depth + 1} onSelect={onSelect} />
        <Component1374 id={id + '-1374'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
