import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1060 } from '../c10/c1060';
import { Component1061 } from '../c10/c1061';
import { Component1062 } from '../c10/c1062';

interface Item353<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode353 { Compact, Expanded, Hidden }

export interface Component353Props extends BaseProps {
  label?: string;
  initialMode?: Mode353;
  children?: ReactNode;
}

function computeItems353(seed: number, size: number): Item353[] {
  const items: Item353[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 460) % 997 });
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

export function Component353({ id, depth, className, onSelect, label = 'Component 353', initialMode = Mode353.Compact }: Component353Props) {
  const [mode, setMode] = useState<Mode353>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems353(460, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode353.Compact ? Mode353.Expanded : Mode353.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode353.Hidden) return null;

  return (
    <section className={classNames('component-353', className, mode === Mode353.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode353.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1060 id={id + '-1060'} depth={depth + 1} onSelect={onSelect} />
        <Component1061 id={id + '-1061'} depth={depth + 1} onSelect={onSelect} />
        <Component1062 id={id + '-1062'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
