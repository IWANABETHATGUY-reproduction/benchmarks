import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1291 } from '../c12/c1291';
import { Component1292 } from '../c12/c1292';
import { Component1293 } from '../c12/c1293';

interface Item430<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode430 { Compact, Expanded, Hidden }

export interface Component430Props extends BaseProps {
  label?: string;
  initialMode?: Mode430;
  children?: ReactNode;
}

function computeItems430(seed: number, size: number): Item430[] {
  const items: Item430[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 330) % 997 });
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

export function Component430({ id, depth, className, onSelect, label = 'Component 430', initialMode = Mode430.Compact }: Component430Props) {
  const [mode, setMode] = useState<Mode430>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems430(330, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode430.Compact ? Mode430.Expanded : Mode430.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode430.Hidden) return null;

  return (
    <section className={classNames('component-430', className, mode === Mode430.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode430.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1291 id={id + '-1291'} depth={depth + 1} onSelect={onSelect} />
        <Component1292 id={id + '-1292'} depth={depth + 1} onSelect={onSelect} />
        <Component1293 id={id + '-1293'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
