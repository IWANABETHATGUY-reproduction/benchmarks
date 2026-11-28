import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component3865 } from '../c38/c3865';
import { Component3866 } from '../c38/c3866';
import { Component3867 } from '../c38/c3867';

interface Item1288<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1288 { Compact, Expanded, Hidden }

export interface Component1288Props extends BaseProps {
  label?: string;
  initialMode?: Mode1288;
  children?: ReactNode;
}

function computeItems1288(seed: number, size: number): Item1288[] {
  const items: Item1288[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 642) % 997 });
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

export function Component1288({ id, depth, className, onSelect, label = 'Component 1288', initialMode = Mode1288.Compact }: Component1288Props) {
  const [mode, setMode] = useState<Mode1288>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1288(642, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1288.Compact ? Mode1288.Expanded : Mode1288.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1288.Hidden) return null;

  return (
    <section className={classNames('component-1288', className, mode === Mode1288.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1288.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component3865 id={id + '-3865'} depth={depth + 1} onSelect={onSelect} />
        <Component3866 id={id + '-3866'} depth={depth + 1} onSelect={onSelect} />
        <Component3867 id={id + '-3867'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
