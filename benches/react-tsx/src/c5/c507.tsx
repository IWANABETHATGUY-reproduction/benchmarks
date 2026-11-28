import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1522 } from '../c15/c1522';
import { Component1523 } from '../c15/c1523';
import { Component1524 } from '../c15/c1524';

interface Item507<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode507 { Compact, Expanded, Hidden }

export interface Component507Props extends BaseProps {
  label?: string;
  initialMode?: Mode507;
  children?: ReactNode;
}

function computeItems507(seed: number, size: number): Item507[] {
  const items: Item507[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 217) % 997 });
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

export function Component507({ id, depth, className, onSelect, label = 'Component 507', initialMode = Mode507.Compact }: Component507Props) {
  const [mode, setMode] = useState<Mode507>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems507(217, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode507.Compact ? Mode507.Expanded : Mode507.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode507.Hidden) return null;

  return (
    <section className={classNames('component-507', className, mode === Mode507.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode507.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1522 id={id + '-1522'} depth={depth + 1} onSelect={onSelect} />
        <Component1523 id={id + '-1523'} depth={depth + 1} onSelect={onSelect} />
        <Component1524 id={id + '-1524'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
