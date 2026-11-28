import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1660 } from '../c16/c1660';
import { Component1661 } from '../c16/c1661';
import { Component1662 } from '../c16/c1662';

interface Item553<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode553 { Compact, Expanded, Hidden }

export interface Component553Props extends BaseProps {
  label?: string;
  initialMode?: Mode553;
  children?: ReactNode;
}

function computeItems553(seed: number, size: number): Item553[] {
  const items: Item553[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 406) % 997 });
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

export function Component553({ id, depth, className, onSelect, label = 'Component 553', initialMode = Mode553.Compact }: Component553Props) {
  const [mode, setMode] = useState<Mode553>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems553(406, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode553.Compact ? Mode553.Expanded : Mode553.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode553.Hidden) return null;

  return (
    <section className={classNames('component-553', className, mode === Mode553.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode553.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1660 id={id + '-1660'} depth={depth + 1} onSelect={onSelect} />
        <Component1661 id={id + '-1661'} depth={depth + 1} onSelect={onSelect} />
        <Component1662 id={id + '-1662'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
