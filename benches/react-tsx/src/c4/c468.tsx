import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1405 } from '../c14/c1405';
import { Component1406 } from '../c14/c1406';
import { Component1407 } from '../c14/c1407';

interface Item468<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode468 { Compact, Expanded, Hidden }

export interface Component468Props extends BaseProps {
  label?: string;
  initialMode?: Mode468;
  children?: ReactNode;
}

function computeItems468(seed: number, size: number): Item468[] {
  const items: Item468[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 364) % 997 });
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

export function Component468({ id, depth, className, onSelect, label = 'Component 468', initialMode = Mode468.Compact }: Component468Props) {
  const [mode, setMode] = useState<Mode468>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems468(364, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode468.Compact ? Mode468.Expanded : Mode468.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode468.Hidden) return null;

  return (
    <section className={classNames('component-468', className, mode === Mode468.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode468.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1405 id={id + '-1405'} depth={depth + 1} onSelect={onSelect} />
        <Component1406 id={id + '-1406'} depth={depth + 1} onSelect={onSelect} />
        <Component1407 id={id + '-1407'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
