import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1414 } from '../c14/c1414';
import { Component1415 } from '../c14/c1415';
import { Component1416 } from '../c14/c1416';

interface Item471<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode471 { Compact, Expanded, Hidden }

export interface Component471Props extends BaseProps {
  label?: string;
  initialMode?: Mode471;
  children?: ReactNode;
}

function computeItems471(seed: number, size: number): Item471[] {
  const items: Item471[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 745) % 997 });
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

export function Component471({ id, depth, className, onSelect, label = 'Component 471', initialMode = Mode471.Compact }: Component471Props) {
  const [mode, setMode] = useState<Mode471>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems471(745, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode471.Compact ? Mode471.Expanded : Mode471.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode471.Hidden) return null;

  return (
    <section className={classNames('component-471', className, mode === Mode471.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode471.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1414 id={id + '-1414'} depth={depth + 1} onSelect={onSelect} />
        <Component1415 id={id + '-1415'} depth={depth + 1} onSelect={onSelect} />
        <Component1416 id={id + '-1416'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
