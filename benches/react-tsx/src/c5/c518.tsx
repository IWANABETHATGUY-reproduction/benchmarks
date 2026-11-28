import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1555 } from '../c15/c1555';
import { Component1556 } from '../c15/c1556';
import { Component1557 } from '../c15/c1557';

interface Item518<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode518 { Compact, Expanded, Hidden }

export interface Component518Props extends BaseProps {
  label?: string;
  initialMode?: Mode518;
  children?: ReactNode;
}

function computeItems518(seed: number, size: number): Item518[] {
  const items: Item518[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 47) % 997 });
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

export function Component518({ id, depth, className, onSelect, label = 'Component 518', initialMode = Mode518.Compact }: Component518Props) {
  const [mode, setMode] = useState<Mode518>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems518(47, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode518.Compact ? Mode518.Expanded : Mode518.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode518.Hidden) return null;

  return (
    <section className={classNames('component-518', className, mode === Mode518.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode518.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1555 id={id + '-1555'} depth={depth + 1} onSelect={onSelect} />
        <Component1556 id={id + '-1556'} depth={depth + 1} onSelect={onSelect} />
        <Component1557 id={id + '-1557'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
