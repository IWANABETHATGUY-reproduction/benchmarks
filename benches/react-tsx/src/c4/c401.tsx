import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1204 } from '../c12/c1204';
import { Component1205 } from '../c12/c1205';
import { Component1206 } from '../c12/c1206';

interface Item401<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode401 { Compact, Expanded, Hidden }

export interface Component401Props extends BaseProps {
  label?: string;
  initialMode?: Mode401;
  children?: ReactNode;
}

function computeItems401(seed: number, size: number): Item401[] {
  const items: Item401[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 650) % 997 });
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

export function Component401({ id, depth, className, onSelect, label = 'Component 401', initialMode = Mode401.Compact }: Component401Props) {
  const [mode, setMode] = useState<Mode401>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems401(650, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode401.Compact ? Mode401.Expanded : Mode401.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode401.Hidden) return null;

  return (
    <section className={classNames('component-401', className, mode === Mode401.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode401.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1204 id={id + '-1204'} depth={depth + 1} onSelect={onSelect} />
        <Component1205 id={id + '-1205'} depth={depth + 1} onSelect={onSelect} />
        <Component1206 id={id + '-1206'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
