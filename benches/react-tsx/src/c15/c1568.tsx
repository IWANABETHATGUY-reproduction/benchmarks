import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4705 } from '../c47/c4705';
import { Component4706 } from '../c47/c4706';
import { Component4707 } from '../c47/c4707';

interface Item1568<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1568 { Compact, Expanded, Hidden }

export interface Component1568Props extends BaseProps {
  label?: string;
  initialMode?: Mode1568;
  children?: ReactNode;
}

function computeItems1568(seed: number, size: number): Item1568[] {
  const items: Item1568[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 548) % 997 });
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

export function Component1568({ id, depth, className, onSelect, label = 'Component 1568', initialMode = Mode1568.Compact }: Component1568Props) {
  const [mode, setMode] = useState<Mode1568>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1568(548, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1568.Compact ? Mode1568.Expanded : Mode1568.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1568.Hidden) return null;

  return (
    <section className={classNames('component-1568', className, mode === Mode1568.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1568.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4705 id={id + '-4705'} depth={depth + 1} onSelect={onSelect} />
        <Component4706 id={id + '-4706'} depth={depth + 1} onSelect={onSelect} />
        <Component4707 id={id + '-4707'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
