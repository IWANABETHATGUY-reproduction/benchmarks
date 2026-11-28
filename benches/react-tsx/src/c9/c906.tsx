import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2719 } from '../c27/c2719';
import { Component2720 } from '../c27/c2720';
import { Component2721 } from '../c27/c2721';

interface Item906<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode906 { Compact, Expanded, Hidden }

export interface Component906Props extends BaseProps {
  label?: string;
  initialMode?: Mode906;
  children?: ReactNode;
}

function computeItems906(seed: number, size: number): Item906[] {
  const items: Item906[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 884) % 997 });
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

export function Component906({ id, depth, className, onSelect, label = 'Component 906', initialMode = Mode906.Compact }: Component906Props) {
  const [mode, setMode] = useState<Mode906>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems906(884, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode906.Compact ? Mode906.Expanded : Mode906.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode906.Hidden) return null;

  return (
    <section className={classNames('component-906', className, mode === Mode906.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode906.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2719 id={id + '-2719'} depth={depth + 1} onSelect={onSelect} />
        <Component2720 id={id + '-2720'} depth={depth + 1} onSelect={onSelect} />
        <Component2721 id={id + '-2721'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
